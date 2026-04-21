import Link from "next/link";

export default function Topbar() {
  return (
    <header className="rk-topbar">
      <button className="rk-topbar-button" aria-label="Меню">☰</button>
      <div className="rk-search hidden md:block">
        <span className="rk-search-icon">🔍</span>
        <input type="search" placeholder="Хайх..." />
      </div>
      <div className="ml-auto flex items-center gap-1">
        <button className="rk-topbar-button" aria-label="Мэдэгдэл" title="Мэдэгдэл">🔔</button>
        <button className="rk-topbar-button" aria-label="Бүтэн дэлгэц" title="Бүтэн дэлгэц">⛶</button>
        <Link href="/" className="rk-topbar-button" title="Нүүр">🏠</Link>
        <div className="ml-2 flex items-center gap-2 pl-3 border-l border-[#eef2f7]">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-sm" style={{ background: "linear-gradient(135deg, #1e84c4, #7f56da)" }}>А</div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-[#323a46] leading-tight">Админ</div>
            <div className="text-xs text-[#8486a7] leading-tight">MCCQA</div>
          </div>
        </div>
      </div>
    </header>
  );
}
