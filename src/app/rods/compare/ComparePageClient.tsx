"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import rodsData from "@/data/rods/rods.json";
import type { Rod } from "@/types/rod";
import { useCompareStore } from "@/store/compare";

const rods = rodsData as Rod[];

const PARAM_LABELS: { key: string; label: string; getValue: (rod: Rod) => string }[] = [
  { key: "brand", label: "品牌", getValue: (r) => r.brand },
  { key: "action", label: "调性", getValue: (r) => r.action },
  { key: "hardness", label: "硬度", getValue: (r) => r.hardness },
  { key: "material", label: "材质", getValue: (r) => r.material },
  { key: "carbonContent", label: "碳素含量", getValue: (r) => r.carbonContent ? `${r.carbonContent}%` : "-" },
  { key: "price", label: "价格", getValue: (r) => `¥${r.price}` },
  { key: "scenarios", label: "适用场景", getValue: (r) => r.scenarios.join("、") },
  { key: "targetFish", label: "目标鱼种", getValue: (r) => r.targetFish.join("、") },
];

function getSpecLabel(key: string): string {
  const map: Record<string, string> = {
    weight: "自重(g)",
    closedLength: "收缩长(cm)",
    sections: "节数",
    tipDiameter: "先径(mm)",
    buttDiameter: "元径(mm)",
  };
  return map[key] || key;
}

export default function ComparePageClient() {
  const searchParams = useSearchParams();
  const store = useCompareStore();

  const urlIds = searchParams.get("ids")?.split(",").filter(Boolean) || [];
  const compareIds = urlIds.length > 0 ? urlIds : store.ids;
  const selected = compareIds.map((id) => rods.find((r) => r.id === id)).filter(Boolean) as Rod[];

  if (selected.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <p className="text-lg text-gray-600 mb-4">还没有选择要对比的鱼竿</p>
        <p className="text-sm text-gray-500 mb-6">请从鱼竿列表中选择 2-4 支鱼竿加入对比</p>
        <Link href="/rods" className="inline-flex px-5 py-2.5 bg-blue-700 text-white rounded-lg hover:bg-blue-800">
          去选择鱼竿
        </Link>
      </div>
    );
  }

  const allLengths = Array.from(new Set(selected.flatMap((r) => r.specs.map((s) => s.length)))).sort((a, b) => a - b);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">首页</Link>
        <span>/</span>
        <Link href="/rods" className="hover:text-blue-700">鱼竿数据库</Link>
        <span>/</span>
        <span className="text-gray-900">参数对比</span>
      </nav>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">鱼竿参数对比</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-3 py-3 text-left w-28 text-gray-500 font-medium">参数</th>
              {selected.map((rod) => (
                <th key={rod.id} className="px-3 py-3 text-left font-semibold">
                  <Link href={`/rods/${rod.id}`} className="text-blue-700 hover:underline">
                    {rod.brand} {rod.series}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PARAM_LABELS.map((param) => {
              const values = selected.map((r) => param.getValue(r));
              const allSame = values.every((v) => v === values[0]);
              return (
                <tr key={param.key} className="border-b border-gray-100">
                  <td className="px-3 py-2.5 text-gray-500 font-medium">{param.label}</td>
                  {values.map((val, i) => (
                    <td
                      key={i}
                      className={`px-3 py-2.5 ${!allSame ? "font-medium text-gray-900" : "text-gray-700"}`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* 各尺寸自重对比 */}
            {allLengths.map((len) => {
              const weights = selected.map((r) => {
                const spec = r.specs.find((s) => s.length === len);
                return spec ? spec.weight : null;
              });
              const validWeights = weights.filter((w): w is number => w !== null);
              const minWeight = Math.min(...validWeights);
              return (
                <tr key={`weight-${len}`} className="border-b border-gray-100">
                  <td className="px-3 py-2.5 text-gray-500 font-medium">{len}m 自重</td>
                  {weights.map((w, i) => (
                    <td
                      key={i}
                      className={`px-3 py-2.5 ${
                        w === minWeight ? "text-green-700 font-semibold" : "text-gray-700"
                      }`}
                    >
                      {w !== null ? `${w}g` : "-"}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
