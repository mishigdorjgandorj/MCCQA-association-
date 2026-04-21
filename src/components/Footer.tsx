import Link from "next/link";
import { flatProducts } from "@/lib/product-catalog";

const productLinks = flatProducts.map((product) => ({
  href: product.href,
  label: product.label,
  code: product.code,
}));

const cols = [
  {
    title: "Бүтээгдэхүүн",
    code: "L01—L03",
    links: productLinks,
  },
  {
    title: "Хэрэглээ",
    code: "U·01—03",
    links: [
      { href: "/use-cases/engineers", label: "Хувь инженер", code: "01" },
      { href: "/use-cases/projects", label: "Төслийн баг", code: "02" },
      { href: "/use-cases/organizations", label: "Байгууллага", code: "03" },
      { href: "/dashboard", label: "Хяналтын самбар", code: "↗" },
    ],
  },
  {
    title: "Платформ",
    code: "SYS",
    links: [
      { href: "/ecosystem", label: "Экосистем", code: "ECO" },
      { href: "/about", label: "Тухай", code: "ABT" },
      { href: "/roadmap", label: "Замын зураг", code: "RMP" },
      { href: "/initiative-100", label: "Алсын чиглэл", code: "DIR" },
      { href: "/pilot", label: "Пилот хүсэх", code: "PLT" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1B2B] text-[#F7F5F0] relative overflow-hidden">
      {/* Decorative blueprint corner */}
      <div className="absolute top-0 right-0 w-[420px] h-[420px] opacity-[0.06] pointer-events-none">
        <svg viewBox="0 0 400 400" fill="none">
          <defs>
            <pattern id="footerGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#footerGrid)" />
          <circle cx="200" cy="200" r="160" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="200" cy="200" r="100" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="200" cy="200" r="40" stroke="white" strokeWidth="0.5" fill="none" />
          <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="0.5" />
          <line x1="200" y1="0" x2="200" y2="400" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-10">
        {/* Big statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 pb-16 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-11 h-11 border-2 border-white flex items-center justify-center">
                <span className="font-display text-white font-bold text-xl leading-none">M</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#C4501E]" />
              </div>
              <div>
                <div className="font-display font-semibold text-xl text-white tracking-tight">MCCQA</div>
                <div className="font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">Массбетон · Quality Association</div>
              </div>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl text-white leading-[1.15] mb-6">
              Бид чанар, стандарт,<br />
              мэдлэгт суурилсан<br />
              барилгын салбарын <span className="text-[#E5A923]">нэгдсэн экосистемийг</span><br />
              хөгжүүлж байна.
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-md">
              <span className="text-white/80 font-semibold">Массбетон Барилгын Чанарын Холбоо</span> — барилгын салбарын чанар, стандарт, мэдлэгийн экосистем хөгжүүлэгч мэргэжлийн холбоо.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/pilot" className="inline-flex items-center gap-2 px-5 py-3 bg-[#C4501E] text-white text-[13px] font-semibold hover:bg-[#A8431A] transition">
                Пилот хүсэх →
              </Link>
              <Link href="/ecosystem" className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 text-white text-[13px] font-semibold hover:bg-white/5 hover:border-white/40 transition">
                Экосистем
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {cols.map((col) => (
              <div key={col.title}>
                <div className="flex items-baseline justify-between mb-5 pb-3 border-b border-white/10">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E5A923]">{col.title}</span>
                  <span className="font-mono-tech text-[10px] text-white/30">{col.code}</span>
                </div>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="group flex items-center justify-between text-[13px] text-white/70 hover:text-white transition">
                        <span>{l.label}</span>
                        <span className="font-mono-tech text-[10px] text-white/30 group-hover:text-[#E5A923] transition">{l.code}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row: status + meta */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-4">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/40 mb-2">Системийн төлөв</div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#2D7A5F] animate-pulse" />
              <span className="text-[13px] text-white/80">Бүх үйлчилгээ идэвхтэй</span>
              <span className="font-mono-tech text-[10px] text-white/30">99.94%</span>
            </div>
          </div>
          <div className="md:col-span-4 md:text-center">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/40 mb-2">Координат</div>
            <div className="font-mono-tech text-[12px] text-white/70 tracking-wider">47.9077° N · 106.8832° E · UB</div>
          </div>
          <div className="md:col-span-4 md:text-right">
            <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/40 mb-2">Хувилбар</div>
            <div className="font-mono-tech text-[12px] text-white/70 tracking-wider">v0.4.2-α · build 2026.04</div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono-tech text-[11px] tracking-wider text-white/40">© 2026 MCCQA · ALL RIGHTS RESERVED</p>
          <p className="font-mono-tech text-[11px] tracking-wider text-white/40">БАРИЛГЫН САЛБАРЫН МЭДЛЭГИЙН СУУРЬД ЗОРИУЛАВ</p>
        </div>
      </div>
    </footer>
  );
}
