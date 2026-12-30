"use client";

import { useAppDispatch } from "@/store/hooks";
import { deleteItem, toggleItem, type Item } from "@/store/trackerSlice";

export default function ItemList({ items, empty }: { items: Item[]; empty: string }) {
  const dispatch = useAppDispatch();
  if (!items.length) return <p className="muted">{empty}</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} className={item.completed ? "ok" : undefined}>
          {item.kind === "todo" && (
            <input type="checkbox" checked={item.completed} aria-label={`Done: ${item.text}`}
              onChange={() => dispatch(toggleItem(item.id))} />
          )}
          <span className="tag">{item.category}</span>
          <span className="text">{item.text}</span>
          <button className="remove" aria-label={`Delete: ${item.text}`}
            onClick={() => window.confirm("Delete this entry?") && dispatch(deleteItem(item.id))}>✕</button>
        </li>
      ))}
    </ul>
  );
}
