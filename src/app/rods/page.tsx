import type { Metadata } from "next";
import { Suspense } from "react";
import RodsListClient from "@/components/rods/RodsListClient";

export const metadata: Metadata = {
  title: "鱼竿数据库",
  description: "台钓鱼竿参数数据库，收录主流品牌鱼竿，支持按调性、硬度、价格等多条件筛选对比。",
};

export default function RodsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-6">加载中...</div>}>
      <RodsListClient />
    </Suspense>
  );
}
