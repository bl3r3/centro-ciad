"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";

type ExerciseHintsProps = {
  hints: string[];
};

export function ExerciseHints({ hints }: ExerciseHintsProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  if (hints.length === 0) {
    return null;
  }

  const visibleHints = hints.slice(0, visibleCount);
  const hasMoreHints = visibleCount < hints.length;

  return (
    <div className="rounded-md border border-amber-200 bg-amber-50 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="text-amber-700" size={20} />
          <h2 className="font-semibold text-slate-950">Pistas</h2>
        </div>
        {hasMoreHints ? (
          <button
            className="inline-flex h-9 items-center rounded-md bg-amber-600 px-3 text-sm font-semibold text-white transition hover:bg-amber-700"
            onClick={() => setVisibleCount((count) => count + 1)}
            type="button"
          >
            Ver pista {visibleCount + 1}
          </button>
        ) : null}
      </div>

      {visibleHints.length > 0 ? (
        <div className="mt-4 grid gap-3">
          {visibleHints.map((hint, index) => (
            <div key={hint} className="rounded-md border border-amber-200 bg-white p-3">
              <p className="text-sm font-semibold text-amber-800">Pista {index + 1}</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{hint}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm leading-6 text-slate-700">
          Si te atascas, abre una pista. Úsalas una por una para seguir pensando.
        </p>
      )}
    </div>
  );
}
