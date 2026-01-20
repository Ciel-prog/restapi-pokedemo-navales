"use client";
import { useState } from "react";

export default function Search({ onSearch }) {
  const [value, setValue] = useState("");

  return (
    <div className="mb-8">
      <input
        placeholder="Search Pokémon..."
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch(e.target.value.toLowerCase());
        }}
        className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all shadow-sm"
      />
    </div>
  );
}