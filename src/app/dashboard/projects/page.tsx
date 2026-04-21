import Link from "next/link";

const projects = [
  { id: "PRJ-001", name: "Улаанбаатар метро 2-р шугам", lead: "Б. Энхбаяр", budget: "₮ 124.6 тэрбум", deadline: "2027-04-15", status: "Идэвхтэй", color: "rk-bg-soft-success", progress: 68 },
  { id: "PRJ-002", name: "Туул голын гүүр", lead: "Г. Цэцэгмаа", budget: "₮ 38.2 тэрбум", deadline: "2026-09-30", status: "Хяналт", color: "rk-bg-soft-warning", progress: 42 },
  { id: "PRJ-003", name: "Дархан цементийн үйлдвэр өргөтгөл", lead: "Д. Батбаяр", budget: "₮ 92.0 тэрбум", deadline: "2026-12-01", status: "Идэвхтэй", color: "rk-bg-soft-success", progress: 81 },
  { id: "PRJ-004", name: "Эрдэнэт орон сууц", lead: "Н. Сүхбат", budget: "₮ 56.4 тэрбум", deadline: "2028-06-20", status: "Төлөвлөж буй", color: "rk-bg-soft-info", progress: 12 },
  { id: "PRJ-005", name: "Хөвсгөл аймгийн сургууль", lead: "Ш. Оюун", budget: "₮ 8.7 тэрбум", deadline: "2026-02-28", status: "Дууссан", color: "rk-bg-soft-primary", progress: 100 },
  { id: "PRJ-006", name: "Сэлэнгэ зам барилга", lead: "Б. Мөнхбат", budget: "₮ 71.3 тэрбум", deadline: "2027-08-10", status: "Идэвхтэй", color: "rk-bg-soft-success", progress: 54 },
  { id: "PRJ-007", name: "Ховд цахилгаан станц", lead: "Т. Болормаа", budget: "₮ 145.0 тэрбум", deadline: "2029-03-15", status: "Зогссон", color: "rk-bg-soft-danger", progress: 24 },
];

export default function ProjectsPage() {
  return (
    <>
      <div className="rk-page-title">
        <div>
          <h4>Төслүүд</h4>
          <div className="rk-breadcrumb mt-1">
            <Link href="/dashboard">Хяналтын самбар</Link> · <span>Төслүүд</span>
          </div>
        </div>
        <button className="rk-btn rk-btn-primary">+ Шинэ төсөл</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {[
          { l: "Нийт", v: projects.length, c: "rk-bg-soft-primary" },
          { l: "Идэвхтэй", v: projects.filter(p => p.status === "Идэвхтэй").length, c: "rk-bg-soft-success" },
          { l: "Хяналтад", v: projects.filter(p => p.status === "Хяналт").length, c: "rk-bg-soft-warning" },
          { l: "Зогссон", v: projects.filter(p => p.status === "Зогссон").length, c: "rk-bg-soft-danger" },
        ].map((s) => (
          <div key={s.l} className="rk-card">
            <div className="rk-card-body flex items-center gap-3">
              <div className={`rk-avatar ${s.c}`}>📋</div>
              <div>
                <p className="text-xs text-[#8486a7] mb-0.5">{s.l}</p>
                <h3 className="text-xl font-bold text-[#323a46] m-0">{s.v}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rk-card">
        <div className="rk-card-body flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="rk-search flex-1 max-w-md">
            <span className="rk-search-icon">🔍</span>
            <input type="search" placeholder="Төслийн нэр, ID хайх..." />
          </div>
          <div className="flex gap-2">
            <select className="text-sm border border-[#eef2f7] rounded-md px-3 py-2 text-[#5d7186] bg-white">
              <option>Бүх төлөв</option>
              <option>Идэвхтэй</option>
              <option>Хяналт</option>
              <option>Дууссан</option>
            </select>
            <button className="rk-btn rk-btn-outline">Шүүлт</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="rk-table">
            <thead>
              <tr><th>ID</th><th>Төсөл</th><th>Хариуцагч</th><th>Төсөв</th><th>Хугацаа</th><th>Гүйцэтгэл</th><th>Төлөв</th></tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td className="font-mono text-xs">{p.id}</td>
                  <td className="font-medium text-[#323a46]">{p.name}</td>
                  <td>{p.lead}</td>
                  <td>{p.budget}</td>
                  <td className="text-xs">{p.deadline}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-[#eef2f7] rounded-full overflow-hidden min-w-[80px]">
                        <div className="h-full" style={{ width: `${p.progress}%`, background: p.progress === 100 ? "#1bb394" : "#1e84c4" }} />
                      </div>
                      <span className="text-xs text-[#5d7186]">{p.progress}%</span>
                    </div>
                  </td>
                  <td><span className={`rk-badge ${p.color}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rk-card-footer flex items-center justify-between">
          <span>Нийт {projects.length} төсөл</span>
          <div className="flex gap-1">
            <button className="rk-btn rk-btn-outline text-xs px-2 py-1">‹</button>
            <button className="rk-btn rk-btn-primary text-xs px-2 py-1">1</button>
            <button className="rk-btn rk-btn-outline text-xs px-2 py-1">2</button>
            <button className="rk-btn rk-btn-outline text-xs px-2 py-1">›</button>
          </div>
        </div>
      </div>
    </>
  );
}
