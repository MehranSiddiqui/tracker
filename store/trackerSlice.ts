import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";
import { shiftKey } from "@/lib/date";

export const CATEGORIES = ["Learn", "Develop", "Apply", "Other"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Kind = "todo" | "done";

export interface Item {
  id: string;
  date: string;
  kind: Kind;
  text: string;
  category: Category;
  completed: boolean;
  createdAt: number;
}

export interface TrackerState {
  hydrated: boolean;
  selectedDate: string;
  items: Item[];
}

const initialState: TrackerState = { hydrated: false, selectedDate: "", items: [] };

const trackerSlice = createSlice({
  name: "tracker",
  initialState,
  reducers: {
    hydrate(state, action: PayloadAction<{ items: Item[]; today: string }>) {
      state.items = action.payload.items;
      state.selectedDate = action.payload.today;
      state.hydrated = true;
    },
    selectDate(state, action: PayloadAction<string>) {
      state.selectedDate = action.payload;
    },
    addItem: {
      reducer(state, action: PayloadAction<Item>) {
        state.items.push(action.payload);
      },
      prepare(input: Pick<Item, "date" | "kind" | "text" | "category">) {
        return { payload: { ...input, id: nanoid(), completed: false, createdAt: Date.now() } };
      },
    },
    toggleItem(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.completed = !item.completed;
    },
    deleteItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    carryOver(state, action: PayloadAction<string>) {
      const next = shiftKey(action.payload, 1);
      for (const item of state.items) {
        if (item.date === action.payload && item.kind === "todo" && !item.completed) item.date = next;
      }
    },
  },
});

export const { hydrate, selectDate, addItem, toggleItem, deleteItem, carryOver } = trackerSlice.actions;
export default trackerSlice.reducer;
