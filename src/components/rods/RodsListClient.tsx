"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import rodsData from "@/data/rods/rods.json";
import brandsData from "@/data/rods/brands.json";
import type { Rod } from "@/types/rod";
import RodCard from "@/components/rods/RodCard";
import FilterPanel, { type FilterState } from "@/components/rods/FilterPanel";

const rods = rodsData as Rod[];

const PRICE_RANGES = [
  { value: "budget", label: "入门 (<300)" },
  { value: "mid", label: "中端 (300-500)" },
  { value: "high", label: "高端 (500-1000)" },
  { value: "premium", label: "旗舰 (>1000)" },
];

const SORT_OPTIONS = [
  { value: "default", label: "默认排序" },
  { value: "price-asc", label: "价格从低到高" },
  { value: "price-desc", label: "价格从高到低" },
  { value: "weight-asc", label: "自重从轻到重" },
  { value: "weight-desc", label: "自重从重到轻" },
];

function getUniqueValues(key: keyof Rod): string[] {
  const set = new Set<string>();
  for (const rod of rods) {
    const val = rod[key];
    if (typeof val === "string") set.add(val);
    if (Array.isArray(val)) val.forEach((v) => { if (typeof v === "string") set.add(v); });
  }
  return Array.from(set);
}

const filterGroups = [
  { key: "brand" as const, label: "品牌", options: brandsData.map((b) => ({ value: b.id, label: b.name })) },
  { key: "action" as const, label: "调性", options: getUniqueValues("action").map((v) => ({ value: v, label: v })) },
  { key: "hardness" as const, label: "硬度", options: getUniqueValues("hardness").map((v) => ({ value: v, label: v })) },
  { key: "priceRange" as const, label: "价位", options: PRICE_RANGES },
  { key: "scenario" as const, label: "场景", options: getUniqueValues("scenarios" as keyof Rod).map((v) => ({ value: v, label: v })) },
];

const fuse = new Fuse(rods, {
  keys: ["brand", "series", "model"],
  threshold: 0.3,
});

export default function RodsListClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "default");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(() => ({
    brand: searchParams.get("brand")?.split(",").filter(Boolean) || [],
    action: searchParams.get("action")?.split(",").filter(Boolean) || [],
    hardness: searchParams.get("hardness")?.split(",").filter(Boolean) || [],
    priceRange: searchParams.get("priceRange")?.split(",").filter(Boolean) || [],
    scenario: searchParams.get("scenario")?.split(",").filter(Boolean) || [],
  }));

  const syncUrl = useCallback(
    (q: string, f: FilterState, s: string) => {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (s !== "default") params.set("sort", s);
      for (const [key, values] of Object.entries(f)) {
        if (values.length > 0) params.set(key, values.join(","));
      }
      const qs = params.toString();
      router.replace(`/rods${qs ? `?${qs}` : ""}`, { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    syncUrl(query, filters, sort);
  }, [query, filters, sort, syncUrl]);

  const filtered = useMemo(() => {
    let result = query ? fuse.search(query).map((r) => r.item) : [...rods];

    if (filters.brand.length) result = result.filter((r) => filters.brand.includes(r.brandId));
    if (filters.action.length) result = result.filter((r) => filters.action.includes(r.action));
    if (filters.hardness.length) result = result.filter((r) => filters.hardness.includes(r.hardness));
    if (filters.priceRange.length) result = result.filter((r) => filters.priceRange.includes(r.priceRange));
    if (filters.scenario.length) result = result.filter((r) => r.scenarios.some((s) => filters.scenario.includes(s)));

    if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sort === "weight-asc" || sort === "weight-desc") {
      const getWeight = (r: Rod) => {
        const spec = r.specs.find((s) => s.length === 5.4) || r.specs[r.specs.length - 1];
        return spec.weight;
      };
      result.sort((a, b) => sort === "weight-asc" ? getWeight(a) - getWeight(b) : getWeight(b) - getWeight(a));
    }

    return result;
  }, [query, filters, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">鱼竿数据库</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索品牌、系列、型号..."
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2.5 rounded-lg border border-gray-300 text-sm bg-white"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <button
            onClick={() => setFilterOpen(true)}
            className="md:hidden px-4 py-2.5 rounded-lg border border-gray-300 text-sm font-medium"
          >
            筛选
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          groups={filterGroups}
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
        />

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="text-lg mb-2">没有找到匹配的鱼竿</p>
              <p className="text-sm">试试调整筛选条件或搜索关键词</p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">共 {filtered.length} 款鱼竿</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((rod) => (
                  <RodCard key={rod.id} rod={rod} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
