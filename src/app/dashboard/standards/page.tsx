import Link from "next/link";

const standards = [
  { code: "MNS-001", name: "Барилгын нэр томьёоны үндэс", category: "Нэр томьёо", color: "rk-bg-soft-primary", version: "v3.2", updated: "2026-03-12", status: "Хүчинтэй" },
  { code: "MNS-014", name: "Барилгын ангиллын систем (UniFormat)", category: "Ангилал", color: "rk-bg-soft-success", version: "v2.0", updated: "2026-02-28", status: "Хүчинтэй" },
  { code: "MNS-027", name: "Бетон, төмөр бетон конструкц", category: "Тодорхойлолт", color: "rk-bg-soft-warning", version: "v4.1", updated: "2025-12-05", status: "Хүчинтэй" },
  { code: "MNS-031", name: "Дулаан тусгаарлалтын шаардлага", category: "Тодорхойлолт", color: "rk-bg-soft-warning", version: "v1.5", updated: "2026-01-20", status: "Хяналт" },
  { code: "MNS-045", name: "Гэрээний стандарт загвар", category: "Гэрээ", color: "rk-bg-soft-purple", version: "v2.3", updated: "2026-04-01", status: "Хүчинтэй" },
  { code: "MNS-052", name: "Барилгын материалын код", category: "Ангилал", color: "rk-bg-soft-success", version: "v1.0", updated: "2026-04-10", status: "Шинэ" },
  { code: "MNS-068", name: "Цахилгаан угсралтын шаардлага", category: "Тодорхойлолт", color: "rk-bg-soft-warning", version: "v3.0", updated: "2025-11-15", status: "Хуучирсан" },
];

export default function StandardsPage() {
  return (
    <>
      <div className="rk-page-title">
        <div>
          <h4>Стандартууд</h4>
          <div className="rk-breadcrumb mt-1">
            <Link href="/dashboard">Хяналтын самбар</Link> · <span>Стандартууд</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rk-btn rk-btn-outline">Татах (.xlsx)</button>
          <button className="rk-btn rk-btn-primary">+ Шинэ стандарт</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {[
          { l: "Нийт стандарт", v: "8,914", c: "rk-bg-soft-primary", i: "📐" },
          { l: "Хүчинтэй", v: "8,612", c: "rk-bg-soft-success", i: "✓" },
          { l: "Хяналтад", v: "184", c: "rk-bg-soft-warning", i: "⚠️" },
          { l: "Хуучирсан", v: "118", c: "rk-bg-soft-danger", i: "✗" },
        ].map((s) => (
          <div key={s.l} className="rk-card">
            <div className="rk-card-body flex items-center gap-3">
              <div className={`rk-avatar ${s.c}`}>{s.i}</div>
              <div>
                <p className="text-xs text-[#8486a7] mb-0.5">{s.l}</p>
                <h3 className="text-xl font-bold text-[#323a46] m-0">{s.v}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rk-card lg:col-span-2">
          <div className="rk-card-body">
            <div className="flex items-center justify-between mb-3">
              <h5 className="rk-card-title">Сүүлийн стандартууд</h5>
              <div className="rk-search max-w-xs">
                <span className="rk-search-icon">🔍</span>
                <input type="search" placeholder="Хайх..." />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="rk-table">
              <thead>
                <tr><th>Код</th><th>Нэр</th><th>Ангилал</th><th>Хувилбар</th><th>Шинэчилсэн</th><th>Төлөв</th></tr>
              </thead>
              <tbody>
                {standards.map((s) => (
                  <tr key={s.code}>
                    <td className="font-mono text-xs font-semibold text-[#1e84c4]">{s.code}</td>
                    <td className="font-medium text-[#323a46]">{s.name}</td>
                    <td><span className={`rk-badge ${s.color}`}>{s.category}</span></td>
                    <td className="text-xs">{s.version}</td>
                    <td className="text-xs">{s.updated}</td>
                    <td>
                      <span className={`rk-badge ${
                        s.status === "Хүчинтэй" ? "rk-bg-soft-success" :
                        s.status === "Шинэ" ? "rk-bg-soft-info" :
                        s.status === "Хяналт" ? "rk-bg-soft-warning" : "rk-bg-soft-danger"
                      }`}>{s.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rk-card">
          <div className="rk-card-body">
            <h5 className="rk-card-title mb-4">Ангиллаар</h5>
            <ul className="space-y-3">
              {[
                { name: "Нэр томьёо", count: 4218, pct: 47, color: "#1e84c4" },
                { name: "Ангилал", count: 1842, pct: 21, color: "#1bb394" },
                { name: "Тодорхойлолт", count: 1604, pct: 18, color: "#f8ac59" },
                { name: "Гэрээ", count: 824, pct: 9, color: "#7f56da" },
                { name: "Бусад", count: 426, pct: 5, color: "#8486a7" },
              ].map((c) => (
                <li key={c.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-[#323a46] font-medium">{c.name}</span>
                    <span className="text-[#8486a7] text-xs">{c.count.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-[#eef2f7] rounded-full overflow-hidden">
                    <div className="h-full" style={{ width: `${c.pct}%`, background: c.color }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
