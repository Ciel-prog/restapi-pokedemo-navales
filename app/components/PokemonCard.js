"use client";
import { useState } from "react";

export default function PokemonCard({ pokemon }) {
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden border border-slate-200 dark:border-slate-700">
      <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950 p-6 flex items-center justify-center min-h-32">
        <img src={pokemon.sprites.front_default} className="h-28 w-28 object-contain" />
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-bold text-center capitalize text-slate-900 dark:text-slate-100 mb-2">
          {pokemon.name}
        </h3>
        
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {pokemon.types.map(t => (
            <span key={t.type.name} className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 text-xs font-semibold rounded-full capitalize">
              {t.type.name}
            </span>
          ))}
        </div>

        <button
          onClick={() => setShowStats(!showStats)}
          className="w-full px-3 py-2 bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white rounded-lg font-medium transition-colors duration-200"
        >
          {showStats ? "Hide Stats" : "Show Stats"}
        </button>

        {showStats && (
          <div className="mt-4 space-y-2 border-t border-slate-200 dark:border-slate-700 pt-4">
            {pokemon.stats.map((s) => (
              <div key={s.stat.name} className="flex justify-between items-center text-sm">
                <span className="text-slate-600 dark:text-slate-400 capitalize font-medium">{s.stat.name}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{width: `${Math.min((s.base_stat / 150) * 100, 100)}%`}}></div>
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold text-right w-8">{s.base_stat}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}