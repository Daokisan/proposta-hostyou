// Resilient storage for preview if browser privacy settings deny persistent storage.
function accessibleStore(name) {
  const memory = new Map();
  let persistent;
  try { persistent = globalThis[name]; } catch { persistent = null; }
  return {
    getItem(key) {
      if (memory.has(key)) return memory.get(key);
      try { return persistent?.getItem(key) ?? null; } catch { return null; }
    },
    setItem(key, value) {
      const str = String(value);
      memory.set(key, str);
      try { persistent?.setItem(key, str); } catch {}
    },
    removeItem(key) {
      memory.set(key, null);
      try { persistent?.removeItem(key); } catch {}
    }
  };
}
export const localStore = accessibleStore('localStorage');
export const sessionStore = accessibleStore('sessionStorage');
