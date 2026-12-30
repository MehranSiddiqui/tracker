"use client";

import { useEffect } from "react";
import { formatKey, shiftKey, todayKey } from "@/lib/date";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loadItems } from "@/store/storage";
import { carryOver, hydrate, selectDate, type Item, type Kind } from "@/store/trackerSlice";
import AddForm from "./AddForm";
import ItemList from "./ItemList";

export default function Tracker() {
  const dispatch = useAppDispatch();
  const { hydrated, selectedDate: date, items } = useAppSelector((s) => s.tracker);

  // localStorage exists only in the browser, so load after the first render
  useEffect(() => {
    dispatch(hydrate({ items: loadItems(), today: todayKey() }));
  }, [dispatch]);

  if (!hydrated) return <main><p className="muted">Loading…</p></main>;

  const on = (day: string, kind: Kind): Item[] =>
    items.filter((i) => i.date === day && i.kind === kind).sort((a, b) => a.createdAt - b.createdAt);

  const next = shiftKey(date, 1);
  const todos = on(date, "todo");
  const history = [...new Set(items.filter((i) => i.date <= todayKey()).map((i) => i.date))]
    .sort().reverse().slice(0, 14);

  return (
    <main>
      <h1>Daily tracker</h1>
      <nav>
        <button onClick={() => dispatch(selectDate(shiftKey(date, -1)))} aria-label="Previous day">‹</button>
        <strong>{formatKey(date)}{date === todayKey() && " (today)"}</strong>
        <button onClick={() => dispatch(selectDate(todayKey()))}>Today</button>
        <button onClick={() => dispatch(selectDate(next))} aria-label="Next day">›</button>
      </nav>

      <section>
        <h2>To do this day</h2>
        <ItemList items={todos} empty="Nothing planned for this day." />
        <AddForm date={date} kind="todo" placeholder="Task…" />
      </section>

      <section>
        <h2>What I did</h2>
        <ItemList items={on(date, "done")} empty="Nothing logged yet." />
        <AddForm date={date} kind="done" placeholder="I did…" />
      </section>

      <section>
        <h2>Plan for the next day</h2>
        <ItemList items={on(next, "todo")} empty="No plan yet." />
        <AddForm date={next} kind="todo" placeholder="Task for the next day…" />
        <button className="wide" disabled={!todos.some((i) => !i.completed)} onClick={() => dispatch(carryOver(date))}>
          Move unfinished tasks to the next day
        </button>
      </section>

      <section>
        <h2>Recent days</h2>
        {history.map((day) => {
          const t = on(day, "todo");
          return (
            <button key={day} className="history" onClick={() => dispatch(selectDate(day))}>
              <span>{formatKey(day)}</span>
              <span>{t.filter((i) => i.completed).length}/{t.length} tasks · {on(day, "done").length} logged</span>
            </button>
          );
        })}
      </section>
    </main>
  );
}
