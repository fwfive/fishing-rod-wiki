import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">鱼竿数据库</h3>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/rods" className="hover:text-blue-700">全部鱼竿</Link></li>
              <li><Link href="/rods/compare" className="hover:text-blue-700">参数对比</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">知识科普</h3>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/knowledge" className="hover:text-blue-700">基础概念</Link></li>
              <li><Link href="/knowledge" className="hover:text-blue-700">选竿指南</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">评测推荐</h3>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/reviews" className="hover:text-blue-700">评测文章</Link></li>
              <li><Link href="/rankings" className="hover:text-blue-700">排行榜</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">工具</h3>
            <ul className="space-y-1 text-gray-600">
              <li><Link href="/guide" className="hover:text-blue-700">选竿助手</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
          <p>台钓鱼竿百科 — 帮助每一位钓友选到合适的鱼竿</p>
          <p className="mt-1">数据仅供参考，以实际产品为准</p>
        </div>
      </div>
    </footer>
  );
}
