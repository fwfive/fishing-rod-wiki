"use client";

import Link from "next/link";
import { useCompareStore } from "@/store/compare";
import rodsData from "@/data/rods/rods.json";
import type { Rod } from "@/types/rod";

const rods = rodsData as Rod[];

export default function CompareBar() {
  const { ids, remove, clear } = useCompareStore();

  if (ids.length === 0) return null;

  const selected = ids.map((id) => rods.find((r) => r.id === id)).filter(Boolean) as Rod[];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          {selected.map((rod) => (
            <div key={rod.id} className="flex items-center gap-1 px-2 py-1 bg-blue-50 rounded text-sm shrink-0">
              <span className="text-blue-800">{rod.brand} {rod.series}</span>
              <button
                onClick={() => remove(rod.id)}
                className="text-blue-400 hover:text-red-500 ml-1"
              >
                ✕
              </button>
            </div>
          ))}
          {ids.length < 4 && (
            <span className="text-xs text-gray-400 shrink-0">还可添加 {4 - ids.length} 支</span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={clear} className="text-xs text-gray-500 hover:text-gray-700">
            清空
          </button>
          <Link
            href={`/rods/compare?ids=${ids.join(",")}`}
            className="px-4 py-2 bg-blue-700 text-white text-sm rounded-lg hover:bg-blue-800 transition-colors"
          >
            对比 ({ids.length})
          </Link>
        </div>
      </div>
    </div>
  );
}
