import { configureStore } from "@reduxjs/toolkit";
import tracker from "./trackerSlice";
import { saveItems } from "./storage";

export function makeStore() {
  const store = configureStore({ reducer: { tracker } });
  let previous = store.getState().tracker.items;
  store.subscribe(() => {
    const { hydrated, items } = store.getState().tracker;
    if (hydrated && items !== previous) saveItems(items);
    previous = items;
  });
  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
