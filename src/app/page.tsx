import Link from "next/link";
import {
  productCodeSummary,
  productCountLabel,
  productLayers as layers,
  totalProducts,
} from "@/lib/product-catalog";

const audiences = [
  { code: "U·01", title: "Хувь инженер", desc: "Хурдан судлах, баримт бичиг боловсруулах, AI туслалцаатай draft гаргах", href: "/use-cases/engineers" },
  { code: "U·02", title: "Төслийн баг", desc: "Шаардлага, scope, QA/QC, баримт бичгийн урсгалаа нэг дороос удирдах", href: "/use-cases/projects" },
  { code: "U·03", title: "Байгууллага", desc: "Өөрийн стандарт, template, мэдлэгийн сан, governance-оо тогтоох", href: "/use-cases/organizations" },
];

const problems = [
  {
    id: "P·01",
    title: "Нэр томьёо нэгдмэл биш",
    desc: "Ижил ойлголтыг байгууллага, төсөл, баримт бүр өөр өөрөөр нэрлэдэг.",
  },
  {
    id: "P·02",
    title: "Нэгдсэн ангиллын бүтэц алга",
    desc: "Өгөгдөл хоорондоо холбогдох суурь код, ангилал, холбоос тогтсонгүй.",
  },
  {
    id: "P·03",
    title: "Техникийн шаардлага файл дотор түгжигддэг",
    desc: "PDF, Word доторх шаардлага системд шууд ашиглагдах өгөгдөл болдоггүй.",
  },
  {
    id: "P·04",
    title: "Стандартын мэдээлэл салангид байна",
    desc: "Монгол, Орос, Хятад болон олон улсын эх сурвалжууд уялдсан хэрэглээнд ордоггүй.",
  },
  {
    id: "P·05",
    title: "Ижил ажил дахин давтагддаг",
    desc: "Инженерүүд ижил мэдээллийг дахин боловсруулах, гараар шивэх, тулгаж шалгах ажилд цаг алддаг.",
  },
  {
    id: "P·06",
    title: "Программууд агуулгатайгаа холбогддоггүй",
    desc: "Төслийн системүүд бодит техникийн мэдлэггүй тул ерөнхий workflow түвшинд хязгаарлагддаг.",
  },
];

const timeline = [
  { year: "2026", phase: "P·1", title: "Суурь", desc: "Нэр томьёо, ангилал, стандартын сангийн тэгшитгэл" },
  { year: "2027", phase: "P·2", title: "Баримт", desc: "Техникийн шаардлага, цар хүрээ, гэрээ боловсруулах системүүд" },
  { year: "2028", phase: "P·3", title: "Хэрэгжилт", desc: "Гүйцэтгэлийн платформ, QA/QC integration" },
  { year: "2030+", phase: "P·4", title: "Тэлэлт", desc: "Салбарын түвшний өргөн хэрэглээ" },
];

const GRAPH_CENTER = { x: 210, y: 210 };
const OUTER_HEX_RADIUS = 128;
const INNER_HEX_RADIUS = 66;
const CENTER_NODE_RADIUS = 46;

const graphNodeSpecs = [
  { code: "CLS", label: "Ангилал", c: "#1F4B7A", angle: -90 },
  { code: "STD", label: "Стандарт", c: "#1F4B7A", angle: -30 },
  { code: "CNT", label: "Гэрээ", c: "#2D7A5F", angle: 30 },
  { code: "SCP", label: "Цар хүрээ", c: "#2D7A5F", angle: 90 },
  { code: "SPC", label: "Шаардлага", c: "#2D7A5F", angle: 150 },
  { code: "TRM", label: "Нэр томьёо", c: "#1F4B7A", angle: 210 },
];

function hexPoint(angle: number, radius: number) {
  const radians = (angle * Math.PI) / 180;

  return {
    x: Number((GRAPH_CENTER.x + Math.cos(radians) * radius).toFixed(1)),
    y: Number((GRAPH_CENTER.y + Math.sin(radians) * radius).toFixed(1)),
  };
}

const graphNodes = graphNodeSpecs.map((node) => ({
  ...node,
  ...hexPoint(node.angle, OUTER_HEX_RADIUS),
}));

const outerHexPoints = graphNodes.map((node) => `${node.x},${node.y}`).join(" ");
const innerHexPoints = graphNodeSpecs
  .map((node) => {
    const point = hexPoint(node.angle, INNER_HEX_RADIUS);
    return `${point.x},${point.y}`;
  })
  .join(" ");

export default function Home() {
  return (
    <>
      {/* ============================================== */}
      {/* HERO — blueprint background, live knowledge graph */}
      {/* ============================================== */}
      <section className="relative bg-paper overflow-hidden border-b border-[#E2DDD2]">
        <div className="absolute inset-0 bg-blueprint pointer-events-none opacity-60" />
        {/* corner crosshairs */}
        <div className="absolute top-6 left-6 w-6 h-6 border-l-2 border-t-2 border-[#0B1B2B] opacity-40" />
        <div className="absolute top-6 right-6 w-6 h-6 border-r-2 border-t-2 border-[#0B1B2B] opacity-40" />
        <div className="absolute bottom-6 left-6 w-6 h-6 border-l-2 border-b-2 border-[#0B1B2B] opacity-40" />
        <div className="absolute bottom-6 right-6 w-6 h-6 border-r-2 border-b-2 border-[#0B1B2B] opacity-40" />

        {/* vertical label left */}
        <div className="hidden xl:block absolute left-4 top-1/2 -translate-y-1/2 text-vertical">
          MCCQA · МЭДЛЭГИЙН ДЭД БҮТЭЦ · 2026
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: copy */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="section-mark">DOC · 001 / ЭХ ХУУДАС</span>
                <span className="font-mono-tech text-[10px] text-[#8A93A0]">ХУВ 04 · 2026.04.20</span>
              </div>

              <h1 className="font-display text-[44px] sm:text-[60px] lg:text-[78px] leading-[0.98] text-[#0B1B2B] tracking-tight font-medium">
                Нэг сүлжээнд<br />
                холбогдсон{" "}
                <span className="text-[#C4501E]">мэдээлэл</span>
              </h1>

              <p className="mt-7 text-[17px] lg:text-[18px] text-[#2A3949] leading-relaxed max-w-2xl">
                Нэр томьёоноос эхлээд гүйцэтгэл хүртэлх мэдээллийг нэг урсгалд уялдуулсан энэхүү тогтолцоо нь инженерийн ажлын хэрэглээг илүү ойлгомжтой, цэгцтэй болгоход чиглэнэ.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/pilot" className="btn-accent">
                  Пилот хүсэх
                  <span className="font-mono-tech text-[11px] opacity-70">→</span>
                </Link>
                <Link href="/ecosystem" className="btn-ghost">
                  Экосистемийг үзэх
                </Link>
              </div>

              {/* quick spec */}
              <div className="mt-12 grid grid-cols-3 gap-px bg-[#E2DDD2] border border-[#E2DDD2] max-w-2xl">
                {[
                  { k: "Давхарга", v: "03", sub: "L01—L03" },
                  { k: "Бүтээгдэхүүн", v: productCountLabel, sub: productCodeSummary },
                  { k: "Ойрын төлөв", v: "3 ЖИЛ", sub: "2026—2028" },
                ].map((s) => (
                  <div key={s.k} className="bg-paper px-4 py-4">
                    <div className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">{s.k}</div>
                    <div className="font-display text-3xl text-[#0B1B2B] mt-1 leading-none">{s.v}</div>
                    <div className="font-mono-tech text-[10px] text-[#1F4B7A] mt-1 truncate">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: live knowledge graph SVG */}
            <div className="lg:col-span-5">
              <div className="relative arch-card bg-white p-1">
                <div className="absolute -top-3 left-4 px-2 bg-paper">
                  <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#1F4B7A]">MCCQA цөм</span>
                </div>
                <div className="relative bg-blueprint-fine p-5">
                  <svg viewBox="0 0 420 420" className="w-full h-auto">
                    <g stroke="#1F4B7A" strokeWidth="1" fill="none" strokeDasharray="3 3" opacity="0.45">
                      {graphNodes.map((node) => (
                        <line key={`edge-${node.code}`} x1={GRAPH_CENTER.x} y1={GRAPH_CENTER.y} x2={node.x} y2={node.y} />
                      ))}
                      <polygon points={outerHexPoints} />
                    </g>

                    <circle cx={GRAPH_CENTER.x} cy={GRAPH_CENTER.y} r={CENTER_NODE_RADIUS} fill="#0B1B2B" />
                    <circle cx={GRAPH_CENTER.x} cy={GRAPH_CENTER.y} r={CENTER_NODE_RADIUS} fill="none" stroke="#0B1B2B" strokeWidth="1" />
                    <polygon
                      points={innerHexPoints}
                      fill="none"
                      stroke="#0B1B2B"
                      strokeWidth="0.5"
                      strokeDasharray="2 4"
                    />
                    <text x={GRAPH_CENTER.x} y="197" textAnchor="middle" fontSize="7" fill="#E5A923" fontFamily="monospace" letterSpacing="2">ҮНДСЭН</text>
                    <text x={GRAPH_CENTER.x} y="213" textAnchor="middle" fontSize="10.5" fill="white" fontFamily="serif" fontWeight="600">Mon-Class</text>
                    <text x={GRAPH_CENTER.x} y="227" textAnchor="middle" fontSize="7.5" fill="white">Гүйцэтгэл</text>

                    {graphNodes.map((node) => (
                      <g key={node.code}>
                        <circle cx={node.x} cy={node.y} r="24" fill="white" stroke={node.c} strokeWidth="1.5" />
                        <text x={node.x} y={node.y - 2} textAnchor="middle" fontSize="8" fill={node.c} fontFamily="monospace" fontWeight="600" letterSpacing="1">{node.code}</text>
                        <text x={node.x} y={node.y + 9} textAnchor="middle" fontSize="7.5" fill="#0B1B2B">{node.label}</text>
                      </g>
                    ))}

                    <line x1="14" y1="210" x2="48" y2="210" stroke="#8A93A0" strokeWidth="0.5" />
                    <text x="14" y="206" fontSize="7" fill="#8A93A0" fontFamily="monospace">∅420</text>
                    <text x="365" y="20" fontSize="7" fill="#8A93A0" fontFamily="monospace">МАСШТАБ 1:1</text>
                  </svg>

                  <div className="mt-4 flex items-center justify-between font-mono-tech text-[10px] text-[#8A93A0] border-t border-[#E2DDD2] pt-3">
                    <span>ЗАНГИЛАА · 7</span>
                    <span>ХОЛБООС · 12</span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A5F] animate-pulse" />
                      ИДЭВХТЭЙ
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* dimension line bottom */}
          <div className="dim-line mt-16">
            <span>2026 · ҮНДЭСЛЭСЭН ҮЕ</span>
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* TRUST STRIP — standards alignment */}
      {/* ============================================== */}
      <section className="bg-[#0B1B2B] text-white py-10 border-b border-[#0B1B2B]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-10">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E5A923]">Стандартын боломжит сан</span>
              <span className="font-mono-tech text-[10px] text-white/40">REF · 0023</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] font-mono-tech text-white/70">
              <span>MNS · Монгол</span>
              <span className="opacity-30">/</span>
              <span>ГОСТ · Россия</span>
              <span className="opacity-30">/</span>
              <span>GB · 中国</span>
              <span className="opacity-30">/</span>
              <span>ISO · International</span>
              <span className="opacity-30">/</span>
              <span>Eurocode · EU</span>
              <span className="opacity-30">/</span>
              <span>OmniClass · USA</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* ORG INTRO — кто бид + захирлын товч үг */}
      {/* ============================================== */}
      <section className="bg-paper py-20 lg:py-24 relative border-b border-[#E2DDD2]">
        <div className="absolute inset-0 bg-blueprint-fine opacity-30 pointer-events-none" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* left: org card */}
            <div className="lg:col-span-5">
              <span className="section-mark mb-5 inline-flex">01 · ХЭН БҮТЭЭЖ БАЙНА ВЭ</span>

              <div className="arch-card bg-white p-7 mt-5">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#1F4B7A]">
                    ORGANIZATION · 001
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#8A93A0]">EST · 2026</span>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 border-2 border-[#0B1B2B] flex items-center justify-center font-display text-2xl font-semibold text-[#0B1B2B] shrink-0 relative">
                    M
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#C4501E]" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0] mb-1">
                      Бүрэн нэр
                    </div>
                    <div className="font-display text-[22px] text-[#0B1B2B] leading-tight">
                      Массбетон Барилгын<br />Чанарын Холбоо
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#1F4B7A] mt-2 tracking-wider">
                      MCCQA — Mass Concrete Construction Quality Association
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
                  <div className="bg-paper px-3 py-3">
                    <div className="font-mono-tech text-[9px] tracking-[0.15em] uppercase text-[#8A93A0]">
                      Хэлбэр
                    </div>
                    <div className="font-display text-[16px] text-[#0B1B2B] mt-1 leading-tight">
                      Мэргэжлийн<br />холбоо
                    </div>
                  </div>
                  <div className="bg-paper px-3 py-3">
                    <div className="font-mono-tech text-[9px] tracking-[0.15em] uppercase text-[#8A93A0]">
                      Чиглэл
                    </div>
                    <div className="font-display text-[16px] text-[#0B1B2B] mt-1 leading-tight">
                      Чанар ·<br />Стандарт
                    </div>
                  </div>
                  <div className="bg-paper px-3 py-3">
                    <div className="font-mono-tech text-[9px] tracking-[0.15em] uppercase text-[#8A93A0]">
                      Байршил
                    </div>
                    <div className="font-display text-[16px] text-[#0B1B2B] mt-1 leading-tight">
                      Улаанбаатар<br />Монгол Улс
                    </div>
                  </div>
                </div>

                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center gap-2 link-underline text-[13px]"
                >
                  Бидний тухай бүрэн уншаарай →
                </Link>
              </div>
            </div>

            {/* right: foreword */}
            <div className="lg:col-span-7 lg:pt-2">
              <div className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A93A0] mb-4">
                FOREWORD — Массбетон Барилгын Чанарын Холбоо
              </div>
              <h2 className="font-display text-3xl lg:text-[44px] leading-[1.15] text-[#0B1B2B]">
                {totalProducts} бүтээгдэхүүн, нэг{" "}
                <span className="italic text-[#C4501E]">нэгдмэл тогтолцоо.</span>
              </h2>

              <div className="mt-7 space-y-5 text-[16px] text-[#2A3949] leading-relaxed max-w-2xl">
                <p>
                  <span className="font-semibold text-[#0B1B2B]">Массбетон Барилгын Чанарын Холбоо</span>{" "}
                  нь Монголын барилгын салбарт чанар, стандарт, мэдлэгийн нэгдмэл суурийг төлөвшүүлэхэд чиглэсэн мэргэжлийн холбоо юм. Бид салбарын бодит хэрэгцээнд тулгуурлан баримт бичиг, ангилал, техникийн шаардлага, гүйцэтгэлийн хэрэгслүүдийг харилцан уялдаатай хөгжүүлэхийг зорьдог.
                </p>
                <p>
                  Энд танилцуулж буй {totalProducts} бүтээгдэхүүн нь тус бүрдээ өөрийн чиг үүрэг, хэрэглээний зориулалттай. Гэвч тэдгээрийн үндсэн үнэ цэнэ нь тусгаар байдлаар бус, нэг өгөгдлийн логик, нэгтгэсэн хэрэглээний хүрээ, нэг мэргэжлийн зорилгын дор холбогдож байгаад оршиж байна.
                </p>
              </div>

              {/* signature block */}
              <div className="mt-8 pt-6 border-t border-[#C9C2B2] max-w-md">
                <div className="font-display italic text-[20px] text-[#0B1B2B] leading-tight">
                  Гүйцэтгэх захирал
                </div>
                <div className="font-mono-tech text-[11px] tracking-[0.15em] uppercase text-[#8A93A0] mt-2">
                  MCCQA · 2026.04.20 · Улаанбаатар
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* PROBLEM — spec sheet style */}
      {/* ============================================== */}
      <section className="bg-paper py-20 lg:py-28 relative">
        <div className="absolute inset-0 bg-blueprint-fine opacity-30 pointer-events-none" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
            <div className="lg:col-span-7">
              <span className="section-mark mb-5 inline-flex">02 · ОДОО БАЙГАА АСУУДАЛ</span>
              <h2 className="font-display text-[40px] sm:text-[44px] lg:text-[46px] xl:text-[50px] text-[#0B1B2B] leading-[1.02] mt-4">
                <span className="block xl:whitespace-nowrap">Барилгын мэдээлэл бий.</span>
                <span className="block italic text-[#C4501E] xl:whitespace-nowrap">Харин цэгцтэй систем дутмаг.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-[17px] text-[#2A3949] leading-relaxed">
                Монголын барилгын салбарт жил бүр их хэмжээний инженерийн мэдлэг, баримт, стандартын мэдээлэл үүсдэг. Гэвч энэ мэдээлэл ихэнхдээ PDF, Word, Excel болон тусдаа файл хэлбэрээр үлдэж, хоорондоо холбогдсон өгөгдөл болон ашиглагддаггүй. Үүний улмаас нэр томьёо, ангилал, техникийн шаардлага, гэрээ, гүйцэтгэлийн мэдээлэл салангид хэвээр байж, давхардал зөрчил үүсэж, алдаа гарах ба цаг алдах шалтгаан болдог.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
            {problems.map((p) => (
              <div key={p.id} className="bg-white p-7 hover:bg-paper transition group">
                <div className="flex items-start justify-between mb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#C4501E] font-semibold">{p.id}</span>
                  <span className="w-6 h-px bg-[#C4501E] mt-2" />
                </div>
                <h3 className="text-[17px] text-[#0B1B2B] leading-snug font-medium">{p.title}</h3>
                <p className="mt-3 text-[14px] text-[#5B6878] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* LAYERS — architectural section drawing */}
      {/* ============================================== */}
      <section className="bg-[#0B1B2B] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-dark" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-dark)" />
          </svg>
        </div>

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-5">
              <span className="section-mark mb-5 inline-flex" style={{ color: "#E5A923" }}>
                <span className="!bg-[#E5A923]" />03 · АРХИТЕКТУР
              </span>
              <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.05] mt-4">
                3 давхарга,<br />
                <span className="italic text-[#E5A923]">нэг суурь.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <p className="text-[17px] text-white/70 leading-relaxed">
                Энэхүү платформ нь 3 давхар архитектуртай. Доод давхарга нь суурь өгөгдөл, дунд давхарга нь холболт ба логик, дээд давхарга нь хэрэглээ болон гүйцэтгэлийн системээс бүрдэнэ. Суурь нь зөв байж, давхаргууд хоорондоо уялдсан үед дээд түвшний платформ тогтвортой ажиллана.
              </p>
            </div>
          </div>

          {/* Section drawing */}
          <div className="space-y-px bg-white/10">
            {[...layers].reverse().map((l, i) => (
              <div key={l.num} className="bg-[#0B1B2B] hover:bg-[#14304F] transition group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-6 lg:px-10 py-10 items-start">
                  {/* level indicator */}
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-12 lg:h-14" style={{ background: l.color }} />
                      <div>
                        <div className="font-mono-tech text-[11px] tracking-[0.15em]" style={{ color: l.color }}>{l.num}</div>
                        <div className="font-mono-tech text-[10px] text-white/40">LEVEL {3 - i}</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="font-mono-tech text-[11px] tracking-[0.15em] text-white/40 uppercase mb-2">{l.en}</div>
                    <h3 className="font-display text-2xl lg:text-3xl text-white leading-tight mb-3">{l.title}</h3>
                    <p className="text-white/60 text-[14px] leading-relaxed max-w-md">{l.desc}</p>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="space-y-2">
                      {l.items.map((it) => (
                        <Link key={it.code} href={it.href} className="flex items-center justify-between px-4 py-3 border border-white/10 hover:border-white/40 hover:bg-white/5 transition group/item">
                          <div className="flex items-center gap-4">
                            <span className="font-mono-tech text-[11px] tracking-[0.1em] font-semibold w-10" style={{ color: l.color }}>{it.code}</span>
                            <span className="text-[14px] text-white">{it.label}</span>
                          </div>
                          <span className="font-mono-tech text-[12px] text-white/40 group-hover/item:text-[#E5A923] transition">→</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* foundation */}
          <div className="mt-px bg-hatch-strong bg-[#1F4B7A] py-5 px-6 lg:px-10 border-t border-[#E5A923]/30">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] tracking-[0.15em] text-[#E5A923]">F · СУУРЬ ӨГӨГДӨЛ</span>
              <span className="font-mono-tech text-[10px] text-white/50">MNS · ГОСТ · GB · ISO · Eurocode</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* PRODUCT CATALOG */}
      {/* ============================================== */}
      <section className="bg-paper py-20 lg:py-28 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12 pb-6 border-b-2 border-[#0B1B2B]">
            <div>
              <span className="section-mark mb-4 inline-flex">04 · БҮТЭЭГДЭХҮҮНИЙ КАТАЛОГ</span>
              <h2 className="font-display text-4xl lg:text-5xl text-[#0B1B2B] leading-[1.05] mt-3">
                {totalProducts} модуль,<br />
                <span className="italic">нэг graph.</span>
              </h2>
            </div>
            <div className="flex items-center gap-3 font-mono-tech text-[11px] text-[#8A93A0] tracking-wider">
              <span>NO. {productCountLabel}</span>
              <span className="w-px h-4 bg-[#C9C2B2]" />
              <span>UPDATED 2026.04</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {layers.flatMap((l) =>
              l.items.map((p) => (
                <Link key={p.code} href={p.href} className="arch-card p-7 group block">
                  <div className="flex items-start justify-between mb-5">
                    <div className="font-mono-tech text-[11px] tracking-[0.15em]" style={{ color: l.color }}>
                      <span className="font-semibold">{l.num}·{p.code}</span>
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#8A93A0]">{l.en}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#0B1B2B] leading-tight mb-3 group-hover:text-[#1F4B7A] transition">
                    {p.label}
                  </h3>
                  <div className="h-px w-10" style={{ background: l.color }} />
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-[12px] text-[#8A93A0] font-mono-tech tracking-wider uppercase">Дэлгэрэнгүй</span>
                    <span className="font-mono-tech text-[14px]" style={{ color: l.color }}>→</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* DATA FLOW */}
      {/* ============================================== */}
      <section className="bg-paper-dark py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-blueprint-fine opacity-40 pointer-events-none" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <span className="section-mark mb-5 inline-flex">05 · ӨГӨГДЛИЙН УРСГАЛ</span>
              <h2 className="font-display text-4xl lg:text-5xl text-[#0B1B2B] leading-[1.05] mt-3">
                Нэр томьёо{" "}
                <span className="italic">→</span>{" "}
                гүйцэтгэл хүртэл{" "}
                <span className="italic">бүх замдаа холбогдсон.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              <p className="text-[17px] text-[#2A3949] leading-relaxed">
                “Бетон B30” гэсэн нэг нэр томьёо ангилал, стандарт, техникийн шаардлага, гэрээ, хяналт шалгалтын түвшинд нэг мөр холбогдоно. Бүх давхрага дотор урсгал ижил утгаар тасралтгүй үргэлжилнэ.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2DDD2] p-6 lg:p-10 relative">
            <div className="absolute -top-3 left-6 px-3 bg-paper-dark">
              <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#1F4B7A]">FLOW · 001 — ЖИШЭЭ</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 lg:gap-2">
              {[
                { code: "TRM", label: "Нэр томьёо", val: "Бетон B30", c: "#1F4B7A" },
                { code: "CLS", label: "Ангилал", val: "23.45.10", c: "#1F4B7A" },
                { code: "STD", label: "Стандарт", val: "MNS-027:2024", c: "#1F4B7A" },
                { code: "SPC", label: "Техникийн шаардлага", val: "3.2.1 Бетон B30", c: "#2D7A5F" },
                { code: "CNT", label: "Гэрээ", val: "§4.2.1 Бетон B30", c: "#2D7A5F" },
                { code: "EXE", label: "Хяналт шалгалт", val: "QA-HS-018", c: "#C4501E" },
              ].map((s, i, arr) => (
                <div key={s.code} className="relative">
                  <div className="border border-[#E2DDD2] p-5 bg-paper">
                    <div className="font-mono-tech text-[10px] tracking-[0.15em] mb-2" style={{ color: s.c }}>{s.code}</div>
                    <div className="text-[13px] text-[#8A93A0] mb-1 leading-snug min-h-[2.25rem]">{s.label}</div>
                    <div className="font-mono-tech text-[15px] text-[#0B1B2B] font-semibold">{s.val}</div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-1 -translate-y-1/2 z-10 w-3 h-3 items-center justify-center bg-paper-dark">
                      <span className="font-mono-tech text-[12px] text-[#C4501E] font-bold">→</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2DDD2] flex items-end justify-between flex-wrap gap-3">
              <span className="font-mono-tech text-[11px] text-[#8A93A0] tracking-wider">6 NODES · 5 EDGES · TRACEABLE END-TO-END</span>
              <div className="ml-auto flex flex-col items-end gap-2">
                <span className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider text-right">
                  Дээрх дугаарлалт нь жишээ болгож үзүүлж байгаа зохиомол утга болно.
                </span>
                <Link href="/ecosystem" className="link-underline text-[13px]">
                  Бүх урсгалыг үзэх →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* AUDIENCES */}
      {/* ============================================== */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-12 pb-6 border-b-2 border-[#0B1B2B]">
            <span className="section-mark mb-4 inline-flex">06 · ХЭН АШИГЛАХ ВЭ</span>
            <h2 className="font-display text-4xl lg:text-5xl text-[#0B1B2B] leading-[1.05] mt-3">Гурван түвшний хэрэглэгч.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((a) => (
              <Link key={a.code} href={a.href} className="arch-card p-8 group block">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-tech text-[11px] tracking-[0.15em] text-[#1F4B7A] font-semibold">{a.code}</span>
                  <span className="w-12 h-12 border-2 border-[#0B1B2B] flex items-center justify-center font-display text-xl font-semibold">{a.code.split("·")[1]}</span>
                </div>
                <h3 className="font-display text-2xl text-[#0B1B2B] leading-tight mb-3 group-hover:text-[#C4501E] transition">{a.title}</h3>
                <p className="text-[14px] text-[#5B6878] leading-relaxed mb-6">{a.desc}</p>
                <span className="link-underline text-[13px]">Хэрэглээ →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* TIMELINE — phased roadmap */}
      {/* ============================================== */}
      <section className="bg-[#0B1B2B] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-48 h-48 border border-white/10 rounded-full spin-slow opacity-40" />
        <div className="absolute top-20 right-20 w-28 h-28 border border-[#E5A923]/20 rounded-full opacity-50" />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-6">
              <span className="section-mark mb-5 inline-flex" style={{ color: "#E5A923" }}>07 · ҮЕ ШАТТАЙ ХӨГЖЛИЙН ЧИГЛЭЛ</span>
              <h2 className="font-display text-4xl lg:text-6xl text-white leading-[1.0] mt-4">
                Барилгын салбарын<br />
                <span className="italic text-[#E5A923]">2026 → 2030+.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pt-4">
              <p className="text-[17px] text-white/70 leading-relaxed mb-6">
                Бид эхний ээлжид өнөөдөр тулгарч буй нэр томьёо, стандарт, баримт, гүйцэтгэлийн тасархай байдлыг шийдэх суурийг бүтээж байна. Дараагийн шатанд энэ суурийг салбарын хэмжээнд аажмаар тэлнэ.
              </p>
              <Link href="/initiative-100" className="inline-flex items-center gap-2 text-[#E5A923] font-semibold border-b border-[#E5A923]/40 pb-1 hover:border-[#E5A923] transition">
                Алсын чиглэл →
              </Link>
            </div>
          </div>

          {/* Phases */}
          <div className="relative">
            {/* horizontal line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-white/15" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative">
              {timeline.map((t, i) => (
                <div key={t.year} className="relative">
                  {/* tick */}
                  <div className="hidden md:block absolute top-12 left-0 w-px h-3 bg-[#E5A923] -translate-y-3" />
                  <div className="hidden md:block absolute top-12 left-0 w-3 h-3 rounded-full bg-[#E5A923] border-2 border-[#0B1B2B] -translate-x-1.5 -translate-y-1.5" />

                  <div className="font-mono-tech text-[11px] tracking-[0.15em] text-[#E5A923] mb-2">{t.phase}</div>
                  <div className="font-display text-4xl lg:text-5xl text-white mb-3 leading-none">{t.year}</div>
                  <div className="text-[18px] font-semibold text-white mb-2">{t.title}</div>
                  <p className="text-[13px] text-white/60 leading-relaxed pr-4">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================== */}
      {/* CTA */}
      {/* ============================================== */}
      <section className="bg-paper py-20 lg:py-28 relative overflow-hidden border-t border-[#E2DDD2]">
        <div className="absolute inset-0 bg-blueprint opacity-50 pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-hatch opacity-50 pointer-events-none" />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-4xl">
            <span className="section-mark mb-5 inline-flex">08 · ЭХЛЭЛ</span>
            <h2 className="font-display text-5xl lg:text-7xl text-[#0B1B2B] leading-[0.98] mt-4 mb-8">
              Барилгын салбарын<br />
              ирээдүйн{" "}
              <span className="italic text-[#C4501E]">суурийг</span><br />
              хамт тавья.
            </h2>
            <p className="text-[18px] text-[#2A3949] leading-relaxed mb-10 max-w-2xl">
              Хэрвээ та инженер, төслийн менежер, эсвэл байгууллагын удирдлага бол —{" "}
              <span className="font-semibold text-[#0B1B2B]">пилот хэрэглэгч</span> болж энэ суурийн хэсэг болоорой.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/pilot" className="btn-accent text-[14px]">
                Пилот хүсэх
                <span className="font-mono-tech text-[11px] opacity-70">→</span>
              </Link>
              <Link href="/about" className="btn-ghost text-[14px]">
                Бидний тухай
              </Link>
              <Link href="/dashboard" className="link-underline text-[14px] ml-2">
                ↗ Самбарыг үзэх
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
