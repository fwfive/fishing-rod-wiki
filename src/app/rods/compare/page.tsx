import type { Metadata } from "next";
import { Suspense } from "react";
import ComparePageClient from "./ComparePageClient";

export const metadata: Metadata = {
  title: "鱼竿参数对比",
  description: "对比不同品牌鱼竿的参数差异，帮助你做出更好的选择。",
};

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-6">加载中...</div>}>
      <ComparePageClient />
    </Suspense>
  );
}
