"use client";

import { useCallback } from "react";

export interface FilterState {
  brand: string[];
  action: string[];
  hardness: string[];
  priceRange: string[];
  scenario: string[];
}

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterGroup {
  key: keyof FilterState;
  label: string;
  options: FilterOption[];
}

interface Props {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  groups: FilterGroup[];
  open?: boolean;
  onClose?: () => void;
}

export default function FilterPanel({ filters, onChange, groups, open, onClose }: Props) {
  const toggle = useCallback(
    (key: keyof FilterState, value: string) => {
      const current = filters[key];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      onChange({ ...filters, [key]: next });
    },
    [filters, onChange]
  );

  const clearAll = () => {
    onChange({ brand: [], action: [], hardness: [], priceRange: [], scenario: [] });
  };

  const hasAnyFilter = Object.values(filters).some((arr) => arr.length > 0);

  const content = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-900">筛选</h2>
        {hasAnyFilter && (
          <button onClick={clearAll} className="text-xs text-blue-600 hover:text-blue-800">
            清除全部
          </button>
        )}
      </div>

      {groups.map((group) => (
        <div key={group.key}>
          <h3 className="text-sm font-medium text-gray-700 mb-2">{group.label}</h3>
          <div className="flex flex-wrap gap-1.5">
            {group.options.map((opt) => {
              const active = filters[group.key].includes(opt.value);
              return (
                <button
                  key={opt.value}
                  onClick={() => toggle(group.key, opt.value)}
                  className={`px-2.5 py-1 text-xs rounded-full border transition-colors ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-300 hover:border-blue-400"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* PC 侧边栏 */}
      <aside className="hidden md:block w-56 shrink-0">{content}</aside>

      {/* 移动端抽屉 */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-5 overflow-y-auto shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">筛选条件</span>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-xl">
                ✕
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
