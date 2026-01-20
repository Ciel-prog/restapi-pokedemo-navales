"use client";

import { useState } from "react";
import Search from "./Search";
import PokemonCard from "./PokemonCard";
import StatsChart from "./StatsChart";

export default function ClientWrapper({ data }) {
  const [query, setQuery] = useState("");

  const filtered = data.filter((p) => p.name.includes(query));

  return (
    <>
      <div className="mb-2">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-1">Pokédex</h2>
        <p className="text-slate-600 dark:text-slate-400">Explore your favorite Pokémon</p>
      </div>
      
      <Search onSearch={setQuery} />

      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <PokemonCard key={p.id} pokemon={p} />
            ))}
          </div>

          {filtered.length === 1 && (
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6">Detailed Stats</h3>
              <StatsChart pokemon={filtered[0]} />
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-slate-600 dark:text-slate-400">No Pokémon found. Try another search!</p>
        </div>
      )}
    </>
  );
}