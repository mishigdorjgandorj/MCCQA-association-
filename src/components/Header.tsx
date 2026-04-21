"use client";

import Link from "next/link";
import { useState } from "react";
import { flatProducts, productCountLabel } from "@/lib/product-catalog";

const productLinks = flatProducts.map((product) => ({
  href: product.href,
  label: product.label,
  code: product.fullCode,
  desc: product.desc,
}));

const useCaseLinks = [
  { href: "/use-cases/engineers", label: "Хувь инженер", code: "U·01" },
  { href: "/use-cases/projects", label: "Төслийн баг", code: "U·02" },
  { href: "/use-cases/organizations", label: "Байгууллага", code: "U·03" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top utility strip */}
      <div className="hidden md:block bg-[#0B1B2B] text-[#F7F5F0] text-[11px]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-7 flex items-center justify-between font-mono-tech tracking-wider">
          <div className="flex items-center gap-6 opacity-80">
            <span>MCCQA · MN</span>
            <span className="hidden lg:inline">VER 0.4.2-α</span>
            <span className="hidden lg:inline">UB · 2026</span>
          </div>
          <div className="flex items-center gap-6 opacity-80">
            <span className="hidden lg:flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A5F] animate-pulse" />
              СИСТЕМ ИДЭВХТЭЙ
            </span>
            <Link href="/initiative-100" className="hover:text-white">АЛСЫН ЧИГЛЭЛ →</Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E2DDD2]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-[68px]">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 border-2 border-[#0B1B2B] flex items-center justify-center bg-[#F7F5F0]">
                <span className="font-display text-[#0B1B2B] font-bold text-lg leading-none">M</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#C4501E]" />
              </div>
              <div className="leading-tight">
                <div className="font-display font-semibold text-[17px] text-[#0B1B2B] tracking-tight">MCCQA</div>
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-[#8A93A0]">Мэдлэгийн суурь</div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center">
              <div className="relative group">
                <button className="px-4 h-[68px] text-[14px] font-medium text-[#2A3949] hover:text-[#0B1B2B] transition flex items-center gap-1.5">
                  Бүтээгдэхүүн
                  <svg className="w-3 h-3 text-[#8A93A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="w-[480px] bg-white border border-[#E2DDD2] shadow-[0_20px_60px_rgba(11,27,43,0.15)]">
                    <div className="px-5 py-3 bg-[#F7F5F0] border-b border-[#E2DDD2] flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#1F4B7A] font-semibold">Бүтээгдэхүүний каталог</span>
                      <span className="font-mono-tech text-[10px] text-[#8A93A0]">{productCountLabel} / {productCountLabel}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-px bg-[#E2DDD2]">
                      {productLinks.map((item) => (
                        <Link key={item.href} href={item.href} className="bg-white p-4 hover:bg-[#F7F5F0] transition">
                          <div className="font-mono-tech text-[10px] tracking-[0.15em] text-[#1F4B7A] mb-1.5">{item.code}</div>
                          <div className="text-[13px] font-semibold text-[#0B1B2B] mb-1">{item.label}</div>
                          <div className="text-[11px] text-[#8A93A0] leading-snug">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/ecosystem" className="px-4 h-[68px] flex items-center text-[14px] font-medium text-[#2A3949] hover:text-[#0B1B2B] transition">Экосистем</Link>

              <div className="relative group">
                <button className="px-4 h-[68px] text-[14px] font-medium text-[#2A3949] hover:text-[#0B1B2B] transition flex items-center gap-1.5">
                  Хэрэглээ
                  <svg className="w-3 h-3 text-[#8A93A0]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="w-64 bg-white border border-[#E2DDD2] shadow-[0_20px_60px_rgba(11,27,43,0.15)]">
                    {useCaseLinks.map((item) => (
                      <Link key={item.href} href={item.href} className="flex items-center justify-between px-4 py-3 text-[13px] text-[#2A3949] hover:bg-[#F7F5F0] hover:text-[#0B1B2B] transition border-b border-[#E2DDD2] last:border-b-0">
                        <span className="font-medium">{item.label}</span>
                        <span className="font-mono-tech text-[10px] text-[#8A93A0]">{item.code}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/about" className="px-4 h-[68px] flex items-center text-[14px] font-medium text-[#2A3949] hover:text-[#0B1B2B] transition">Тухай</Link>
              <Link href="/roadmap" className="px-4 h-[68px] flex items-center text-[14px] font-medium text-[#2A3949] hover:text-[#0B1B2B] transition">Замын зураг</Link>
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/dashboard" className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-[#0B1B2B] hover:bg-[#EFEAE0] transition border border-transparent hover:border-[#E2DDD2]">
                <span className="font-mono-tech text-[10px] text-[#1F4B7A]">↗</span>
                Самбар
              </Link>
              <Link href="/pilot" className="hidden sm:inline-flex btn-accent px-5 py-2.5 text-[13px]">
                Пилот хүсэх
              </Link>
              <button className="lg:hidden p-2 text-[#0B1B2B]" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Меню">
                {mobileOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="square" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="square" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2DDD2] bg-[#F7F5F0]">
            <div className="px-4 py-5 space-y-1">
              <p className="px-2 pt-1 pb-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#1F4B7A] font-semibold">Бүтээгдэхүүн</p>
              {productLinks.map((l) => (
                <Link key={l.href} href={l.href} className="flex items-center justify-between px-3 py-2.5 text-sm text-[#2A3949] hover:bg-white transition border border-transparent hover:border-[#E2DDD2]" onClick={() => setMobileOpen(false)}>
                  <span>{l.label}</span>
                  <span className="font-mono-tech text-[10px] text-[#8A93A0]">{l.code}</span>
                </Link>
              ))}
              <Link href="/ecosystem" className="block px-3 py-2.5 text-sm font-semibold text-[#0B1B2B] hover:bg-white transition" onClick={() => setMobileOpen(false)}>Экосистем</Link>
              <p className="px-2 pt-3 pb-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#1F4B7A] font-semibold">Хэрэглээ</p>
              {useCaseLinks.map((l) => (
                <Link key={l.href} href={l.href} className="block px-3 py-2.5 text-sm text-[#2A3949] hover:bg-white transition" onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              ))}
              <Link href="/about" className="block px-3 py-2.5 text-sm font-semibold text-[#0B1B2B] hover:bg-white transition" onClick={() => setMobileOpen(false)}>Тухай</Link>
              <Link href="/roadmap" className="block px-3 py-2.5 text-sm font-semibold text-[#0B1B2B] hover:bg-white transition" onClick={() => setMobileOpen(false)}>Замын зураг</Link>
              <Link href="/initiative-100" className="block px-3 py-2.5 text-sm font-semibold text-[#0B1B2B] hover:bg-white transition" onClick={() => setMobileOpen(false)}>Алсын чиглэл</Link>
              <Link href="/dashboard" className="block px-3 py-2.5 text-sm font-semibold text-[#0B1B2B] hover:bg-white transition" onClick={() => setMobileOpen(false)}>↗ Самбар</Link>
              <div className="pt-3 mt-2 border-t border-[#E2DDD2]">
                <Link href="/pilot" className="block w-full text-center btn-accent px-5 py-3 text-sm" onClick={() => setMobileOpen(false)}>Пилот хүсэх</Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
