import { CATEGORIES, type Item } from "./trackerSlice";

const KEY = "daily-tracker:v1";

const seed = (text: string, category: Item["category"], n: number): Item => ({
  id: `seed-${n}`, date: "2026-12-30", kind: "todo", text, category, completed: false, createdAt: n,
});

/** Shown only the first time the app opens in a browser. */
const SEED: Item[] = [
  seed("Finish the API data gathering and Kaggle mini project", "Learn", 1),
  seed("List what works in The Indexing App and start the Queue/Worker service", "Develop", 2),
  seed("Send 3–5 targeted applications or referral requests", "Apply", 3),
];

const isItem = (v: unknown): v is Item => {
  const i = v as Item;
  return !!i && typeof i.id === "string" && typeof i.date === "string" && typeof i.text === "string" &&
    (i.kind === "todo" || i.kind === "done") && CATEGORIES.includes(i.category);
};

export function loadItems(): Item[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return SEED;
    const data: unknown = JSON.parse(raw);
    if (Array.isArray(data) && data.every(isItem)) return data;
    localStorage.setItem(`${KEY}:backup`, raw); // keep unreadable data instead of losing it
  } catch {
    // storage blocked or corrupt: start empty
  }
  return [];
}

export function saveItems(items: Item[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    console.warn("Could not save tracker data");
  }
}
