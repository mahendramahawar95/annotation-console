import localforage from "localforage";

export const db = localforage.createInstance({
  name: "annotation-console",
  storeName: "task-cache",
});
