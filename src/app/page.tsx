import Link from "next/link";

const features = [
  {
    href: "/rods",
    icon: "📊",
    title: "鱼竿数据库",
    description: "收录主流品牌鱼竿参数，支持多条件筛选和对比",
  },
  {
    href: "/knowledge",
    icon: "📖",
    title: "知识科普",
    description: "从调性到选竿，系统了解台钓鱼竿知识",
  },
  {
    href: "/reviews",
    icon: "⭐",
    title: "评测推荐",
    description: "真实评测与场景推荐，帮你找到合适的竿",
  },
  {
    href: "/rankings",
    icon: "🏆",
    title: "排行榜",
    description: "各价位段性价比排行，数据透明可信",
  },
  {
    href: "/rods/compare",
    icon: "⚖️",
    title: "参数对比",
    description: "最多 4 支竿同时对比，差异一目了然",
  },
  {
    href: "/guide",
    icon: "🎯",
    title: "选竿助手",
    description: "回答几个问题，为你推荐最合适的鱼竿",
  },
];

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-blue-50 to-white py-12 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 mb-4">
            台钓鱼竿百科
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            参数查询 · 知识科普 · 评测推荐
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> — </span>
            帮助每一位钓友选到合适的鱼竿
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/rods"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors"
            >
              浏览鱼竿数据库
            </Link>
            <Link
              href="/guide"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              选竿助手
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="group block p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 mb-2">
                {feature.title}
              </h2>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
