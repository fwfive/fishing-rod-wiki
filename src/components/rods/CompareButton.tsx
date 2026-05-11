"use client";

import { useCompareStore } from "@/store/compare";

export default function CompareButton({ rodId }: { rodId: string }) {
  const { ids, add, remove, has } = useCompareStore();
  const isSelected = has(rodId);
  const isFull = ids.length >= 4;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        isSelected ? remove(rodId) : add(rodId);
      }}
      disabled={!isSelected && isFull}
      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
        isSelected
          ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
          : isFull
            ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
            : "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:text-blue-700"
      }`}
    >
      {isSelected ? "已加入对比" : isFull ? "对比已满" : "+ 对比"}
    </button>
  );
}
