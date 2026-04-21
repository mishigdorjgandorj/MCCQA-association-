import type { Metadata } from "next";
import { PageHero, SectionShell, CodeBadge, CTABand } from "@/components/arch";

export const metadata: Metadata = {
  title: "Замын зураг — MCCQA",
  description:
    "2026 оноос эхэлж MCCQA-ийн үндсэн 3 системийг нэвтрүүлж, дараа нь IoT, улсын хэмжээний хэрэглээ, олон улсын тэлэлт рүү шилжих замын зураг.",
};

const phases = [
  {
    code: "P·1",
    year: "2026",
    title: "Үндсэн систем",
    en: "Core systems launch",
    color: "#1F4B7A",
    status: "ИДЭВХТЭЙ",
    items: [
      { id: "M·01", label: "L01 — Нэр томьёо, ангилал, стандартын сан v1" },
      { id: "M·02", label: "L02 — Техникийн баримтжуулалтын системүүд v1" },
      { id: "M·03", label: "L03 — Гүйцэтгэлийн платформ v1" },
      { id: "M·04", label: "Эхний пилот нэвтрүүлэлт — 10 төсөл" },
      { id: "M·05", label: "Багийн болон байгууллагын тариф нээх" },
    ],
  },
  {
    code: "P·2",
    year: "2027",
    title: "Тогтворжилт",
    en: "Adoption and stabilization",
    color: "#2D7A5F",
    status: "ТӨЛӨВЛӨГДСӨН",
    items: [
      { id: "M·06", label: "Систем хоорондын өгөгдлийн логик v2" },
      { id: "M·07", label: "QA/QC шалгалт, тайлангийн урсгал" },
      { id: "M·08", label: "Байгууллагын эрх, аудит, удирдлагын хяналт" },
      { id: "M·09", label: "50+ төсөлд нэвтрүүлэлт" },
    ],
  },
  {
    code: "P·3",
    year: "2028-2029",
    title: "Өргөтгөл",
    en: "IoT and national scale",
    color: "#C4501E",
    status: "ТӨЛӨВЛӨГДСӨН",
    items: [
      { id: "M·10", label: "IoT мэдрэгч, талбайн төхөөрөмжийн холболт" },
      { id: "M·11", label: "BIM холболт (IFC)" },
      { id: "M·12", label: "Улсын хэмжээний төслийн хэрэглээний загварууд" },
      { id: "M·13", label: "Нийтийн болон хувийн томоохон төслүүдэд нэвтрүүлэлт" },
    ],
  },
  {
    code: "P·4",
    year: "2030+",
    title: "Тэлэлт",
    en: "Regional and international growth",
    color: "#E5A923",
    status: "ДАРААГИЙН ҮЕ",
    items: [
      { id: "M·14", label: "Нээлттэй интерфэйс дээр суурилсан өгөгдлийн солилцоо" },
      { id: "M·15", label: "Олон хэлний хувилбар, гадаад хэрэглээнд бэлэн болгох" },
      { id: "M·16", label: "Бүсийн түншлэл, олон улсын туршилтын төслүүд" },
      { id: "M·17", label: "Экспортын боломжтой бүтээгдэхүүн ба үйлчилгээ" },
    ],
  },
];

const phaseCount = phases.length;
const milestoneCount = phases.reduce((sum, phase) => sum + phase.items.length, 0);

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        doc="ROADMAP · 001"
        rev="REV 04 · 2026.04"
        mark="2026 → 2030+ · НЭВТРҮҮЛЭЛТЭЭС ӨРГӨТГӨЛ РҮҮ"
        title="Барилгын"
        italicWord="замын зураг"
        italicColor="#C4501E"
        subtitle="Энэ бол хэт урт амбицын тунхаг биш. 2026 онд үндсэн 3 системээ хэрэглээнд нэвтрүүлж, түүнээс хойш тогтворжилт, IoT, улсын хэмжээний хэрэглээ, олон улсын тэлэлт рүү үе шаттай шилжих бодит төлөвлөгөөг энд харуулж байна."
        spec={[
          { k: "Үндсэн систем", v: "03", sub: "L01 · L02 · L03" },
          { k: "Үе шат", v: String(phaseCount).padStart(2, "0"), sub: "P·1 → P·4" },
          { k: "Зорилт", v: String(milestoneCount).padStart(2, "0"), sub: "2026 → 2030+" },
        ]}
      />

      {/* PHASES */}
      <SectionShell
        doc="01 · ҮЕ ШАТУУД"
        title="Дөрвөн үе шат,"
        italicWord="нэг чиглэл"
        intro="Эхний шатанд үндсэн 3 системийг бодитоор нэвтрүүлнэ. Дараагийн шатуудад хэрэглээг тогтворжуулж, IoT болон үндэсний хэмжээний хэрэглээ рүү тэлээд, эцэст нь олон улсын гарц бий болгоно."
        blueprint
      >
        <div className="space-y-px bg-[#E2DDD2] border border-[#E2DDD2]">
          {phases.map((p, i) => (
            <div key={p.code} className="bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 lg:p-10">
                {/* phase header */}
                <div className="lg:col-span-3 border-r border-[#E2DDD2] lg:pr-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2" style={{ background: p.color }} />
                    <CodeBadge color={p.color}>{p.code}</CodeBadge>
                  </div>
                  <div
                    className="font-display text-5xl text-[#0B1B2B] leading-none mb-2"
                    style={{ color: p.color }}
                  >
                    {p.year}
                  </div>
                  <div className="font-display text-xl text-[#0B1B2B] mb-1">
                    {p.title}
                  </div>
                  <div className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A93A0] uppercase mb-4">
                    {p.en}
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] px-2 py-1 border border-[#E2DDD2]">
                    {i === 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2D7A5F] animate-pulse" />
                    )}
                    <span style={{ color: i === 0 ? "#2D7A5F" : "#8A93A0" }}>
                      {p.status}
                    </span>
                  </div>
                </div>

                {/* milestones */}
                <div className="lg:col-span-9">
                  <div className="font-mono-tech text-[10px] tracking-[0.15em] text-[#8A93A0] uppercase mb-4">
                    Үе шатны зорилт — {p.items.length} зүйл
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
                    {p.items.map((it) => (
                      <div key={it.id} className="bg-paper px-5 py-4 flex items-start gap-4">
                        <CodeBadge color={p.color} className="shrink-0 pt-0.5">
                          {it.id}
                        </CodeBadge>
                        <span className="text-[14px] text-[#0B1B2B] leading-snug">
                          {it.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* TIMELINE STRIP */}
      <SectionShell
        doc="02 · ХУГАЦААНЫ ХЭМЖЭЭ"
        title="2026 →"
        italicWord="2030+"
        italicColor="#E5A923"
        variant="ink"
      >
        <div className="relative">
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-white/15" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative">
            {phases.map((p) => (
              <div key={p.code} className="relative">
                <div className="hidden md:block absolute top-12 left-0 w-3 h-3 rounded-full bg-[#E5A923] border-2 border-[#0B1B2B] -translate-x-1.5 -translate-y-1.5" />
                <CodeBadge color="#E5A923">{p.code}</CodeBadge>
                <div className="font-display text-4xl lg:text-5xl text-white mt-2 mb-3 leading-none">
                  {p.year}
                </div>
                <div className="text-[16px] font-semibold text-white mb-1">{p.title}</div>
                <p className="text-[12px] text-white/60">{p.en}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      <CTABand
        doc="03 · ОРОЛЦОО"
        title="2026 оны нэвтрүүлэлтийн"
        italicWord="хэсэг болоорой"
        subtitle="Эхний пилот байгууллагууд үндсэн 3 системийн бодит хэрэглээ, кейс, сайжруулалтыг тодорхойлно."
        primary={{ href: "/pilot", label: "Пилот хүсэх" }}
        secondary={{ href: "/ecosystem", label: "Экосистем" }}
      />
    </>
  );
}
