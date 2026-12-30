"use client";

import { useState, type FormEvent } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addItem, CATEGORIES, type Category, type Kind } from "@/store/trackerSlice";

export default function AddForm({ date, kind, placeholder }: { date: string; kind: Kind; placeholder: string }) {
  const dispatch = useAppDispatch();
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category>("Learn");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addItem({ date, kind, category, text: text.trim() }));
    setText("");
  };

  return (
    <form onSubmit={submit}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      <select value={category} onChange={(e) => setCategory(e.target.value as Category)} aria-label="Category">
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <button type="submit">Add</button>
    </form>
  );
}
