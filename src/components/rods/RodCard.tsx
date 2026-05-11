"use client";

import Link from "next/link";
import type { Rod } from "@/types/rod";
import CompareButton from "./CompareButton";

export default function RodCard({ rod }: { rod: Rod }) {
  const mainSpec = rod.specs.find((s) => s.length === 5.4) || rod.specs[rod.specs.length - 1];

  return (
    <div className="group relative rounded-xl border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition-all">
      <Link href={`/rods/${rod.id}`} className="block">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span className="text-xs text-gray-500">{rod.brand}</span>
            <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-700">
              {rod.series}
            </h3>
          </div>
          <span className="text-lg font-bold text-orange-600">¥{rod.price}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="inline-block px-2 py-0.5 text-xs rounded bg-blue-50 text-blue-700">
            {rod.action}
          </span>
          <span className="inline-block px-2 py-0.5 text-xs rounded bg-green-50 text-green-700">
            {rod.hardness}
          </span>
          <span className="inline-block px-2 py-0.5 text-xs rounded bg-purple-50 text-purple-700">
            {rod.material.length > 8 ? rod.material.slice(0, 8) + "…" : rod.material}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600">
          <div>
            <span className="text-gray-400">尺寸：</span>
            {rod.specs.map((s) => s.length).join(" / ")}米
          </div>
          <div>
            <span className="text-gray-400">自重：</span>
            {mainSpec.weight}g ({mainSpec.length}m)
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {rod.scenarios.slice(0, 3).map((s) => (
            <span key={s} className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
              {s}
            </span>
          ))}
        </div>
      </Link>

      <div className="absolute top-3 right-3">
        <CompareButton rodId={rod.id} />
      </div>
    </div>
  );
}
