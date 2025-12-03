// Minimal stub for the `idb` package to avoid IndexedDB usage in React Native.
console.log("Using IDB shim");
export const openDB = async () => {
  throw new Error("IndexedDB is not supported on React Native.");
};

export const deleteDB = async () => {
  throw new Error("IndexedDB is not supported on React Native.");
};

export const wrap = (value) => value;
export const unwrap = (value) => value;
