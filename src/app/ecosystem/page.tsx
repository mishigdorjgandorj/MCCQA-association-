import type { Metadata } from "next";
import Link from "next/link";
import {
  PageHero,
  SectionShell,
  CodeBadge,
  CTABand,
  FlowDiagram,
} from "@/components/arch";
import {
  productCodeSummary,
  productCountLabel,
  productLayers as layers,
} from "@/lib/product-catalog";

export const metadata: Metadata = {
  title: "Экосистем — MCCQA",
  description:
    "MCCQA-аас хөгжүүлж буй бие даасан бүтээгдэхүүнүүдийг нэг өгөгдлийн суурь дээр уялдуулсан нэгдсэн экосистем.",
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        doc="ECOSYSTEM · 001"
        rev="REV 04 · 2026.04"
        mark="3 ДАВХАРГА · 7 БҮТЭЭГДЭХҮҮН · НЭГ ӨГӨГДЛИЙН ЛОГИК"
        title="Барилгын салбарын"
        italicWord="мэдлэгийн дэд бүтэц"
        subtitle="Энэ төсөл нэг платформ, цөөн тооны ажлын хэрэгслээр хязгаарлагдахгүй. MCCQA-аас хөгжүүлж буй нэр томьёо, ангиллын систем, стандартын сан, техникийн баримтжуулалт, гүйцэтгэлийн бие даасан системүүд нэг өгөгдлийн суурь дээр уялдан, нэгдсэн экосистемийг бүрдүүлж байна."
        spec={[
          { k: "Давхарга", v: "03", sub: "L01 — L03" },
          { k: "Бүтээгдэхүүн", v: productCountLabel, sub: productCodeSummary },
          { k: "Үндсэн стандарт", v: "06", sub: "MNS·ГОСТ·GB·ISO·EC·OmniCl." },
        ]}
      />

      {/* MASTER DIAGRAM */}
      <SectionShell
        doc="01 · ARCHITECTURAL DRAWING"
        title="Системийн"
        italicWord="ерөнхий зураг"
        intro="Архитектурын зураг шиг — суурь дээр давхарга, давхарга дээр давхарга. Доорх давхарга нь дээрхээ үргэлжлүүлдэг."
        blueprint
      >
        <div className="bg-white border border-[#E2DDD2] p-6 lg:p-10 relative">
          <div className="absolute -top-3 left-6 px-3 bg-paper">
            <CodeBadge>FIG · MASTER GRAPH</CodeBadge>
          </div>

          <svg viewBox="0 0 1200 720" className="w-full h-auto">
            <defs>
              <pattern id="bp" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1F4B7A" strokeWidth="0.3" opacity="0.15" />
              </pattern>
            </defs>
            <rect width="1200" height="720" fill="url(#bp)" />

            {/* L01 row */}
            <g>
              <line x1="40" y1="180" x2="1160" y2="180" stroke="#1F4B7A" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
              <text x="40" y="100" fontSize="11" fill="#1F4B7A" fontFamily="monospace" letterSpacing="2">L01 · KNOWLEDGE INFRASTRUCTURE</text>
              <line x1="40" y1="110" x2="280" y2="110" stroke="#1F4B7A" strokeWidth="1" />

              <g>
                <rect x="120" y="130" width="200" height="100" fill="white" stroke="#1F4B7A" strokeWidth="2" />
                <text x="220" y="160" textAnchor="middle" fontSize="11" fill="#1F4B7A" fontFamily="monospace" fontWeight="700">L01·TRM</text>
                <text x="220" y="185" textAnchor="middle" fontSize="14" fill="#0B1B2B" fontWeight="600">Нэр томьёо</text>
                <text x="220" y="205" textAnchor="middle" fontSize="10" fill="#8A93A0" fontFamily="monospace">2-language · MN/EN</text>
              </g>
              <g>
                <rect x="500" y="130" width="200" height="100" fill="white" stroke="#1F4B7A" strokeWidth="2" />
                <text x="600" y="160" textAnchor="middle" fontSize="11" fill="#1F4B7A" fontFamily="monospace" fontWeight="700">L01·CLS</text>
                <text x="600" y="185" textAnchor="middle" fontSize="14" fill="#0B1B2B" fontWeight="600">Ангилал</text>
                <text x="600" y="205" textAnchor="middle" fontSize="10" fill="#8A93A0" fontFamily="monospace">OmniClass-aware</text>
              </g>
              <g>
                <rect x="880" y="130" width="200" height="100" fill="white" stroke="#1F4B7A" strokeWidth="2" />
                <text x="980" y="160" textAnchor="middle" fontSize="11" fill="#1F4B7A" fontFamily="monospace" fontWeight="700">L01·STD</text>
                <text x="980" y="185" textAnchor="middle" fontSize="14" fill="#0B1B2B" fontWeight="600">Стандартын сан</text>
                <text x="980" y="205" textAnchor="middle" fontSize="10" fill="#8A93A0" fontFamily="monospace">MNS · ISO · EC</text>
              </g>
            </g>

            {/* L02 row */}
            <g>
              <line x1="40" y1="380" x2="1160" y2="380" stroke="#2D7A5F" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
              <text x="40" y="300" fontSize="11" fill="#2D7A5F" fontFamily="monospace" letterSpacing="2">L02 · TECHNICAL DOCUMENTATION LAYER</text>
              <line x1="40" y1="310" x2="280" y2="310" stroke="#2D7A5F" strokeWidth="1" />

              <g>
                <rect x="120" y="330" width="200" height="100" fill="white" stroke="#2D7A5F" strokeWidth="2" />
                <text x="220" y="360" textAnchor="middle" fontSize="11" fill="#2D7A5F" fontFamily="monospace" fontWeight="700">L02·SPC</text>
                <text x="220" y="383" textAnchor="middle" fontSize="12" fill="#0B1B2B" fontWeight="600">Техникийн шаардлага</text>
                <text x="220" y="400" textAnchor="middle" fontSize="12" fill="#0B1B2B" fontWeight="600">боловсруулах систем</text>
                <text x="220" y="418" textAnchor="middle" fontSize="9" fill="#8A93A0" fontFamily="monospace">Spec authoring AI</text>
              </g>
              <g>
                <rect x="500" y="330" width="200" height="100" fill="white" stroke="#2D7A5F" strokeWidth="2" />
                <text x="600" y="360" textAnchor="middle" fontSize="11" fill="#2D7A5F" fontFamily="monospace" fontWeight="700">L02·SCP</text>
                <text x="600" y="383" textAnchor="middle" fontSize="12" fill="#0B1B2B" fontWeight="600">Ажлын цар хүрээ</text>
                <text x="600" y="400" textAnchor="middle" fontSize="12" fill="#0B1B2B" fontWeight="600">боловсруулах систем</text>
                <text x="600" y="418" textAnchor="middle" fontSize="9" fill="#8A93A0" fontFamily="monospace">WBS · BoQ aware</text>
              </g>
              <g>
                <rect x="880" y="330" width="200" height="100" fill="white" stroke="#2D7A5F" strokeWidth="2" />
                <text x="980" y="360" textAnchor="middle" fontSize="11" fill="#2D7A5F" fontFamily="monospace" fontWeight="700">L02·CNT</text>
                <text x="980" y="383" textAnchor="middle" fontSize="12" fill="#0B1B2B" fontWeight="600">Гэрээ боловсруулах</text>
                <text x="980" y="400" textAnchor="middle" fontSize="12" fill="#0B1B2B" fontWeight="600">систем</text>
                <text x="980" y="418" textAnchor="middle" fontSize="9" fill="#8A93A0" fontFamily="monospace">Clause graph</text>
              </g>
            </g>

            {/* L03 row */}
            <g>
              <line x1="40" y1="600" x2="1160" y2="600" stroke="#C4501E" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
              <text x="40" y="520" fontSize="11" fill="#C4501E" fontFamily="monospace" letterSpacing="2">L03 · IMPLEMENTATION LAYER</text>
              <line x1="40" y1="530" x2="280" y2="530" stroke="#C4501E" strokeWidth="1" />

              <g>
                <rect x="500" y="550" width="200" height="100" fill="#0B1B2B" stroke="#C4501E" strokeWidth="2" />
                <text x="600" y="580" textAnchor="middle" fontSize="11" fill="#E5A923" fontFamily="monospace" fontWeight="700">L03·EXE</text>
                <text x="600" y="605" textAnchor="middle" fontSize="13" fill="white" fontWeight="600">Гүйцэтгэлийн платформ</text>
                <text x="600" y="625" textAnchor="middle" fontSize="10" fill="white" fontFamily="monospace" opacity="0.7">QA/QC · Inspection</text>
              </g>
            </g>

            {/* connections */}
            <g stroke="#0B1B2B" strokeWidth="0.8" fill="none" opacity="0.3" strokeDasharray="2 3">
              <line x1="220" y1="230" x2="220" y2="330" />
              <line x1="220" y1="230" x2="600" y2="330" />
              <line x1="600" y1="230" x2="220" y2="330" />
              <line x1="600" y1="230" x2="600" y2="330" />
              <line x1="600" y1="230" x2="980" y2="330" />
              <line x1="980" y1="230" x2="600" y2="330" />
              <line x1="980" y1="230" x2="980" y2="330" />
              <line x1="220" y1="430" x2="600" y2="550" />
              <line x1="600" y1="430" x2="600" y2="550" />
              <line x1="980" y1="430" x2="600" y2="550" />
            </g>

            {/* foundation hatch */}
            <rect x="0" y="690" width="1200" height="30" fill="url(#hatch)" />
            <defs>
              <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#0B1B2B" strokeWidth="1" opacity="0.4" />
              </pattern>
            </defs>
            <text x="600" y="710" textAnchor="middle" fontSize="10" fill="#0B1B2B" fontFamily="monospace" letterSpacing="2">F · СУУРЬ ӨГӨГДӨЛ · MNS·ГОСТ·GB·ISO·Eurocode</text>

            {/* dimensions */}
            <text x="1180" y="20" textAnchor="end" fontSize="9" fill="#8A93A0" fontFamily="monospace">SCALE 1:1 · NODES 7 · EDGES 10</text>
          </svg>

          <div className="mt-6 pt-5 border-t border-[#E2DDD2] flex items-center justify-between flex-wrap gap-3">
            <span className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider">
              FIG · MASTER GRAPH · LIVE
            </span>
            <span className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#2D7A5F]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A5F] animate-pulse" />
              SYSTEM ACTIVE
            </span>
          </div>
        </div>
      </SectionShell>

      {/* LAYERS DEEP DIVE */}
      <SectionShell
        doc="02 · ДАВХАРГА БҮРИЙН ТАЙЛБАР"
        title="Гурван давхарга,"
        italicWord="нэг суурь"
        variant="ink"
      >
        <div className="space-y-px bg-white/10">
          {layers.map((l, i) => (
            <div key={l.num} className="bg-[#0B1B2B] hover:bg-[#14304F] transition group">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-6 lg:px-10 py-10">
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-1 h-12" style={{ background: l.color }} />
                    <div>
                      <CodeBadge color={l.color}>{l.num}</CodeBadge>
                      <div className="font-mono-tech text-[10px] text-white/40 mt-1">
                        LEVEL {3 - i}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <div className="font-mono-tech text-[11px] tracking-[0.15em] text-white/40 uppercase mb-2">
                    {l.en}
                  </div>
                  <h3 className="font-display text-2xl text-white">{l.title}</h3>
                </div>
                <div className="lg:col-span-5 space-y-2">
                  {l.items.map((p) => (
                    <Link
                      key={p.code}
                      href={p.href}
                      className="flex items-center justify-between px-4 py-3 border border-white/10 hover:border-white/40 hover:bg-white/5 transition"
                    >
                      <div className="flex items-center gap-4">
                        <CodeBadge color={l.color}>{l.num}·{p.code}</CodeBadge>
                        <span className="text-[14px] text-white">{p.label}</span>
                      </div>
                      <span
                        className="font-mono-tech text-[12px] text-white/40 group-hover:text-[#E5A923]"
                      >
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-px bg-hatch-strong bg-[#1F4B7A] py-5 px-6 lg:px-10 border-t border-[#E5A923]/30">
          <div className="flex items-center justify-between">
            <CodeBadge color="#E5A923">F · СУУРЬ ӨГӨГДӨЛ</CodeBadge>
            <span className="font-mono-tech text-[10px] text-white/60">
              MNS · ГОСТ · GB · ISO · Eurocode · OmniClass
            </span>
          </div>
        </div>
      </SectionShell>

      {/* DATA FLOW */}
      <SectionShell
        doc="03 · ӨГӨГДЛИЙН УРСГАЛ"
        title="Нэг нэр томьёо, нэг утга,"
        italicWord="нэг урсгал"
        variant="paper-dark"
        blueprint
        intro="“Бетон B30” гэсэн нэг нэр томьёо бүх системд ижил утгаар хэрэглэгдэж, ангилал, стандарт, техникийн шаардлага, гэрээ, шалгалтын түвшинд хэрхэн нэг мөр холбогдож байгааг энэ жишээ харуулна."
      >
        <FlowDiagram
          title="FLOW · 001 · БЕТОН B30"
          variant="paper-dark"
          steps={[
            { code: "TRM", label: "Нэр томьёо", val: "Бетон B30", color: "#1F4B7A" },
            { code: "CLS", label: "Ангилал", val: "23.45.10", color: "#1F4B7A" },
            { code: "STD", label: "Стандарт", val: "MNS-027:2024", color: "#1F4B7A" },
            { code: "SPC", label: "Техникийн шаардлага", val: "3.2.1 Бетон B30", color: "#2D7A5F" },
            { code: "CNT", label: "Гэрээ", val: "§4.2.1 Бетон B30", color: "#2D7A5F" },
            { code: "EXE", label: "Хяналт шалгалт", val: "QA-HS-018", color: "#C4501E" },
          ]}
        />
      </SectionShell>

      <CTABand
        doc="04 · ЭХЛЭЛ"
        title="Системийн нэг хэсэг"
        italicWord="болоорой"
        subtitle="Пилот хүсэлтээр та L01, L02, L03-аас нэг систем сонгох эсвэл бүх давхаргыг хамтад нь турших боломжтой. Багийн болон байгууллагын тарифт нээлттэй."
        primary={{ href: "/pilot", label: "Пилот хүсэх" }}
        secondary={{ href: "/roadmap", label: "Замын зураг" }}
        link={{ href: "/dashboard", label: "Самбарыг үзэх" }}
        quickLinksLabel="Систем сонгох"
        quickLinks={[
          { href: "/pilot?interest=L01", code: "L01", label: "Нэр томьёо · Ангилал · Стандартын сан" },
          { href: "/pilot?interest=L02", code: "L02", label: "Техникийн баримтжуулалт" },
          { href: "/pilot?interest=L03", code: "L03", label: "Гүйцэтгэлийн платформ" },
        ]}
      />
    </>
  );
}
