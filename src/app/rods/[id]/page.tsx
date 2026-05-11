import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import rodsData from "@/data/rods/rods.json";
import brandsData from "@/data/rods/brands.json";
import type { Rod } from "@/types/rod";
import RodCard from "@/components/rods/RodCard";

const rods = rodsData as Rod[];

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return rods.map((rod) => ({ id: rod.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const rod = rods.find((r) => r.id === id);
  if (!rod) return { title: "未找到" };
  return {
    title: `${rod.brand} ${rod.series} - 参数详情`,
    description: `${rod.brand}${rod.series}鱼竿参数详情：${rod.action}、${rod.hardness}、${rod.material}。适用场景：${rod.scenarios.join("、")}。`,
  };
}

function getSimilarRods(current: Rod): Rod[] {
  return rods
    .filter((r) => r.id !== current.id && r.action === current.action)
    .filter((r) => r.price >= current.price * 0.7 && r.price <= current.price * 1.3)
    .slice(0, 4);
}

export default async function RodDetailPage({ params }: Props) {
  const { id } = await params;
  const rod = rods.find((r) => r.id === id);
  if (!rod) notFound();

  const brand = brandsData.find((b) => b.id === rod.brandId);
  const similar = getSimilarRods(rod);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      {/* 面包屑 */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">首页</Link>
        <span>/</span>
        <Link href="/rods" className="hover:text-blue-700">鱼竿数据库</Link>
        <span>/</span>
        <span className="text-gray-900">{rod.brand} {rod.series}</span>
      </nav>

      {/* 标题区 */}
      <div className="mb-8">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">{rod.brand}{brand ? ` · ${brand.country}` : ""}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{rod.series}</h1>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-orange-600">¥{rod.price}</p>
            <p className="text-xs text-gray-500 mt-1">
              {rod.priceRange === "budget" && "入门级"}
              {rod.priceRange === "mid" && "中端"}
              {rod.priceRange === "high" && "高端"}
              {rod.priceRange === "premium" && "旗舰"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {rod.features.map((f) => (
            <span key={f} className="px-2.5 py-1 text-xs rounded-full bg-blue-50 text-blue-700">{f}</span>
          ))}
        </div>
      </div>

      {/* 基本参数 */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">基本参数</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gray-50 rounded-xl p-4">
          <div>
            <p className="text-xs text-gray-500">调性</p>
            <p className="font-medium">{rod.action}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">硬度</p>
            <p className="font-medium">{rod.hardness}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">材质</p>
            <p className="font-medium text-sm">{rod.material}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">碳素含量</p>
            <p className="font-medium">{rod.carbonContent ? `${rod.carbonContent}%` : "-"}</p>
          </div>
        </div>
      </section>

      {/* 尺寸规格表 */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">尺寸规格</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-3 py-2 font-medium text-gray-700">长度(m)</th>
                <th className="px-3 py-2 font-medium text-gray-700">自重(g)</th>
                <th className="px-3 py-2 font-medium text-gray-700">收缩长(cm)</th>
                <th className="px-3 py-2 font-medium text-gray-700">节数</th>
                <th className="px-3 py-2 font-medium text-gray-700">先径(mm)</th>
                <th className="px-3 py-2 font-medium text-gray-700">元径(mm)</th>
              </tr>
            </thead>
            <tbody>
              {rod.specs.map((spec) => (
                <tr key={spec.length} className="border-t border-gray-100">
                  <td className="px-3 py-2 font-medium">{spec.length}</td>
                  <td className="px-3 py-2">{spec.weight}</td>
                  <td className="px-3 py-2">{spec.closedLength}</td>
                  <td className="px-3 py-2">{spec.sections}</td>
                  <td className="px-3 py-2">{spec.tipDiameter ?? "-"}</td>
                  <td className="px-3 py-2">{spec.buttDiameter ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 适用场景 */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">适用场景与目标鱼种</h2>
        <div className="flex flex-wrap gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1.5">适用场景</p>
            <div className="flex flex-wrap gap-1.5">
              {rod.scenarios.map((s) => (
                <span key={s} className="px-2.5 py-1 text-xs rounded bg-green-50 text-green-700">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1.5">目标鱼种</p>
            <div className="flex flex-wrap gap-1.5">
              {rod.targetFish.map((f) => (
                <span key={f} className="px-2.5 py-1 text-xs rounded bg-orange-50 text-orange-700">{f}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 相似推荐 */}
      {similar.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">相似鱼竿推荐</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {similar.map((r) => (
              <RodCard key={r.id} rod={r} />
            ))}
          </div>
        </section>
      )}

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: `${rod.brand} ${rod.series}`,
            brand: { "@type": "Brand", name: rod.brand },
            description: `${rod.action} ${rod.hardness} ${rod.material}`,
            offers: {
              "@type": "Offer",
              price: rod.price,
              priceCurrency: "CNY",
            },
          }),
        }}
      />
    </div>
  );
}
