// Provide stub IndexedDB globals so firebase packages that expect the browser
// API do not crash on React Native/Hermes.
const idbGlobals = [
  "IDBFactory",
  "IDBIndex",
  "IDBKeyRange",
  "IDBTransaction",
  "IDBObjectStore",
  "IDBCursor",
  "IDBCursorWithValue",
  "IDBDatabase",
  "IDBRequest",
  "IDBOpenDBRequest",
  "IDBVersionChangeEvent",
];

idbGlobals.forEach((key) => {
  if (typeof globalThis[key] === "undefined") {
    globalThis[key] = class NoIndexedDB {};
  }
});

const __DEV__SAFE = typeof __DEV__ !== "undefined" ? __DEV__ : true;

if (__DEV__SAFE) {
  // eslint-disable-next-line no-console
  console.log("IndexedDB polyfills loaded");
}

const stub = () => {
  throw new Error("IndexedDB is not supported in this environment.");
};

globalThis.indexedDB = new Proxy(
  {},
  {
    get(target, prop) {
      console.log("indexedDB access:", prop);
      if (prop === "open") {
        return stub;
      }
      if (prop === "deleteDatabase") {
        return stub;
      }
      if (prop === "transaction") {
        return stub;
      }
      return undefined;
    },
  }
);
