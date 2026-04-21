import Link from "next/link";

const stats = [
  { label: "Бүртгэлтэй төсөл", value: "342", change: "+12.4%", up: true, icon: "📋", soft: "rk-bg-soft-primary", more: "Сүүлийн сар" },
  { label: "Стандарт нэр томьёо", value: "8,914", change: "+3.1%", up: true, icon: "🔤", soft: "rk-bg-soft-success", more: "Сүүлийн сар" },
  { label: "Идэвхтэй гэрээ", value: "126", change: "-1.8%", up: false, icon: "📄", soft: "rk-bg-soft-warning", more: "Сүүлийн сар" },
  { label: "Хэрэглэгч", value: "1,287", change: "+8.7%", up: true, icon: "👥", soft: "rk-bg-soft-purple", more: "Сүүлийн сар" },
];

const projects = [
  { name: "Улаанбаатар метро 2-р шугам", status: "Идэвхтэй", color: "rk-bg-soft-success", lead: "Б. Энхбаяр", progress: 68 },
  { name: "Туул голын гүүр", status: "Хяналт", color: "rk-bg-soft-warning", lead: "Г. Цэцэгмаа", progress: 42 },
  { name: "Дархан цементийн үйлдвэр", status: "Идэвхтэй", color: "rk-bg-soft-success", lead: "Д. Батбаяр", progress: 81 },
  { name: "Эрдэнэт орон сууц", status: "Төлөвлөж буй", color: "rk-bg-soft-info", lead: "Н. Сүхбат", progress: 12 },
  { name: "Хөвсгөл сургууль", status: "Дууссан", color: "rk-bg-soft-primary", lead: "Ш. Оюун", progress: 100 },
];

const activity = [
  { user: "Б. Энхбаяр", action: "шинэ стандарт нэмлээ", time: "5 мин өмнө", color: "#1e84c4" },
  { user: "Г. Цэцэгмаа", action: "төслийн гүйцэтгэл шинэчиллээ", time: "32 мин өмнө", color: "#1bb394" },
  { user: "Д. Батбаяр", action: "гэрээний хувилбарыг batter дэвшүүлэв", time: "1 цагийн өмнө", color: "#7f56da" },
  { user: "Ш. Оюун", action: "ангилал засварлав", time: "3 цагийн өмнө", color: "#f8ac59" },
  { user: "Н. Сүхбат", action: "тендерт оролцлоо", time: "өчигдөр", color: "#ed5565" },
];

export default function DashboardPage() {
  return (
    <>
      <div className="rk-page-title">
        <div>
          <h4>Хяналтын самбар</h4>
          <div className="rk-breadcrumb mt-1">
            <Link href="/">Нүүр</Link> · <span>Хяналтын самбар</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rk-btn rk-btn-outline">Тайлан татах</button>
          <button className="rk-btn rk-btn-primary">+ Шинэ төсөл</button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rk-card">
            <div className="rk-card-body">
              <div className="flex items-center justify-between">
                <div className={`rk-avatar ${s.soft}`}>{s.icon}</div>
                <div className="text-right">
                  <p className="text-xs text-[#8486a7] mb-1">{s.label}</p>
                  <h3 className="text-xl font-bold text-[#323a46] m-0">{s.value}</h3>
                </div>
              </div>
            </div>
            <div className="rk-card-footer flex items-center justify-between">
              <span>
                <span className={s.up ? "text-[#1bb394] font-semibold" : "text-[#ed5565] font-semibold"}>
                  {s.up ? "▲" : "▼"} {s.change}
                </span>
                <span className="text-[#8486a7] ml-2">{s.more}</span>
              </span>
              <a href="#!" className="text-[#5d7186] font-semibold">Дэлгэрэнгүй</a>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row (placeholders) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div className="rk-card lg:col-span-2">
          <div className="rk-card-body">
            <div className="flex items-center justify-between mb-4">
              <h5 className="rk-card-title">Төслийн гүйцэтгэлийн хандлага</h5>
              <select className="text-sm border border-[#eef2f7] rounded-md px-2 py-1 text-[#5d7186]">
                <option>Сүүлийн 6 сар</option>
                <option>Сүүлийн жил</option>
              </select>
            </div>
            {/* Simple SVG line chart */}
            <svg viewBox="0 0 600 220" className="w-full h-56">
              <defs>
                <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1e84c4" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#1e84c4" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[40, 80, 120, 160, 200].map((y) => (
                <line key={y} x1="40" x2="580" y1={y} y2={y} stroke="#eef2f7" />
              ))}
              <path d="M40,170 L130,140 L220,160 L310,90 L400,110 L490,60 L580,80 L580,200 L40,200 Z" fill="url(#g1)" />
              <path d="M40,170 L130,140 L220,160 L310,90 L400,110 L490,60 L580,80" fill="none" stroke="#1e84c4" strokeWidth="2.5" />
              <path d="M40,180 L130,170 L220,140 L310,150 L400,130 L490,120 L580,100" fill="none" stroke="#7f56da" strokeWidth="2" strokeDasharray="4 4" />
              {["1-р сар", "2", "3", "4", "5", "6", "7"].map((m, i) => (
                <text key={i} x={40 + i * 90} y="218" fontSize="11" fill="#8486a7" textAnchor="middle">{m}</text>
              ))}
            </svg>
            <div className="flex gap-4 text-xs text-[#5d7186] mt-2">
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ background: "#1e84c4" }} /> Идэвхтэй</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm" style={{ background: "#7f56da" }} /> Дууссан</span>
            </div>
          </div>
        </div>

        <div className="rk-card">
          <div className="rk-card-body">
            <h5 className="rk-card-title mb-4">Стандартын ашиглалт</h5>
            {/* Simple donut */}
            <div className="flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-44 h-44">
                <circle cx="60" cy="60" r="48" fill="none" stroke="#eef2f7" strokeWidth="14" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#1e84c4" strokeWidth="14" strokeDasharray="180 302" strokeDashoffset="0" transform="rotate(-90 60 60)" strokeLinecap="round" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#1bb394" strokeWidth="14" strokeDasharray="80 302" strokeDashoffset="-180" transform="rotate(-90 60 60)" strokeLinecap="round" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#f8ac59" strokeWidth="14" strokeDasharray="42 302" strokeDashoffset="-260" transform="rotate(-90 60 60)" strokeLinecap="round" />
                <text x="60" y="58" textAnchor="middle" fontSize="20" fontWeight="700" fill="#323a46">62%</text>
                <text x="60" y="74" textAnchor="middle" fontSize="9" fill="#8486a7">бүрэн</text>
              </svg>
            </div>
            <div className="space-y-2 mt-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: "#1e84c4" }} /> Нэр томьёо</span>
                <span className="font-semibold text-[#323a46]">62%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: "#1bb394" }} /> Ангилал</span>
                <span className="font-semibold text-[#323a46]">28%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: "#f8ac59" }} /> Тодорхойлолт</span>
                <span className="font-semibold text-[#323a46]">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects table + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div className="rk-card lg:col-span-2">
          <div className="rk-card-body">
            <div className="flex items-center justify-between mb-3">
              <h5 className="rk-card-title">Сүүлийн төслүүд</h5>
              <Link href="/dashboard/projects" className="text-sm text-[#1e84c4] font-semibold">Бүгдийг харах →</Link>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="rk-table">
              <thead>
                <tr><th>Төсөл</th><th>Хариуцагч</th><th>Гүйцэтгэл</th><th>Төлөв</th></tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.name}>
                    <td className="font-medium text-[#323a46]">{p.name}</td>
                    <td>{p.lead}</td>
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
        </div>

        <div className="rk-card">
          <div className="rk-card-body">
            <h5 className="rk-card-title mb-4">Сүүлийн идэвхжил</h5>
            <ul className="space-y-4">
              {activity.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0" style={{ background: a.color }}>
                    {a.user.split(" ")[1]?.[0] ?? a.user[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#323a46] m-0">
                      <span className="font-semibold">{a.user}</span> {a.action}
                    </p>
                    <p className="text-xs text-[#8486a7] mt-0.5 m-0">{a.time}</p>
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
