/* ===== Lightweight progress storage — localStorage + IndexedDB backup ===== */

const ProgressStore = (() => {
  const KEY = 'noorquest_progress';
  const DB_NAME = 'NoorQuestDB';
  const STORE = 'progress';
  let dbPromise = null;
  let storageKey = KEY;

  function getStorageKey() {
    return storageKey || KEY;
  }

  function setStorageKey(key) {
    storageKey = key || KEY;
  }

  function openDb() {
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    if (!dbPromise) {
      dbPromise = new Promise((resolve) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
    }
    return dbPromise;
  }

  function readLocal() {
    try {
      const raw = localStorage.getItem(getStorageKey());
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function writeLocal(data) {
    localStorage.setItem(getStorageKey(), JSON.stringify(data));
  }

  function readIdb() {
    return openDb().then((db) => {
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(getStorageKey());
        req.onsuccess = () => {
          try {
            resolve(req.result ? JSON.parse(req.result) : null);
          } catch {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      });
    });
  }

  function writeIdb(data) {
    openDb().then((db) => {
      if (!db) return;
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(JSON.stringify(data), getStorageKey());
    });
  }

  function normalize(data, defaults) {
    const merged = { ...defaults, ...data };
    if (!Array.isArray(merged.completedPath)) merged.completedPath = [];
    if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
    if (!Array.isArray(merged.completedStories)) merged.completedStories = [];
    if (!Array.isArray(merged.masteredNames)) merged.masteredNames = [];
    if (!Array.isArray(merged.expandedUnits)) merged.expandedUnits = [1];
    if (typeof merged.stars !== 'number') merged.stars = 0;
    if (!Array.isArray(merged.ownedRewards)) merged.ownedRewards = [];
    if (!Array.isArray(merged.completedAlphabetPath)) merged.completedAlphabetPath = [];
    if (!Array.isArray(merged.masteredLetters)) merged.masteredLetters = [];
    if (!merged.mosqueHome || typeof merged.mosqueHome !== 'object') {
      merged.mosqueHome = { carpet: 0, walls: 0, lights: 0, mihrab: 0, windows: 0, plants: 0 };
    }
    return merged;
  }

  return {
    KEY,
    getStorageKey,
    setStorageKey,

    load(defaults) {
      const local = readLocal();
      if (local) return normalize(local, defaults);
      return { ...defaults };
    },

    save(data) {
      writeLocal(data);
      writeIdb(data);
    },

    restoreIfMissing(defaults, onRestore) {
      if (readLocal()) return Promise.resolve(false);
      return readIdb().then((idb) => {
        if (!idb) return false;
        onRestore(normalize(idb, defaults));
        return true;
      });
    }
  };
})();

if (typeof window !== 'undefined') {
  window.ProgressStore = ProgressStore;
}
