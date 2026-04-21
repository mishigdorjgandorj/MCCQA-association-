import Link from "next/link";
import {
  PageHero,
  SectionShell,
  ArchCard,
  CodeBadge,
  CTABand,
  SectionMark,
} from "@/components/arch";
import { flatProducts } from "@/lib/product-catalog";

interface ProductPageProps {
  title: string;
  subtitle: string;
  layer: string;
  /** Backwards-compat: blue/emerald/amber. Maps to the new palette. */
  layerColor: "blue" | "emerald" | "amber";
  /** Code identifier shown as L0X·XXX, e.g. "L01·TRM" */
  code?: string;
  /** Layer index L01/L02/L03 — derived from layerColor when omitted */
  layerCode?: string;
  problem: string[];
  solution: string;
  features: { title: string; desc: string }[];
  audiences: string[];
  executionLink: string;
  ctaText?: string;
}

const layerMap = {
  blue: { color: "#1F4B7A", code: "L01", en: "Knowledge Infrastructure" },
  emerald: { color: "#2D7A5F", code: "L02", en: "Technical Documentation Layer" },
  amber: { color: "#C4501E", code: "L03", en: "Implementation Layer" },
} as const;

export default function ProductPageTemplate({
  title,
  subtitle,
  layer,
  layerColor,
  code,
  layerCode,
  problem,
  solution,
  features,
  audiences,
  executionLink,
  ctaText = "Хамтрах",
}: ProductPageProps) {
  const meta = layerMap[layerColor];
  const finalLayerCode = layerCode || meta.code;
  const finalCode = code || `${finalLayerCode}·???`;

  return (
    <>
      {/* HERO */}
      <PageHero
        doc={`PRODUCT · ${finalCode}`}
        rev="REV 04 · 2026.04"
        mark={
          <span style={{ color: meta.color }}>
            {finalLayerCode} — {layer.toUpperCase()}
          </span>
        }
        title={title}
        italicColor={meta.color}
        subtitle={subtitle}
        spec={[
          { k: "Давхарга", v: finalLayerCode, sub: meta.en, color: meta.color },
          { k: "Код", v: finalCode.split("·")[1] || "—", sub: meta.en, color: meta.color },
          { k: "Үе шат", v: "α", sub: "Pilot — 2026", color: meta.color },
        ]}
      />

      {/* PROBLEM */}
      <SectionShell
        doc="01 · АСУУДАЛ"
        title="Юу шийддэг"
        italicWord="вэ?"
        italicColor={meta.color}
        intro="Энэ модуль нь доорх жагсаалтад буй хүндрэлүүдийг тогтолцоотойгоор арилгахад зориулагдсан."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
          {problem.map((p, i) => (
            <div key={i} className="bg-white p-7">
              <div className="flex items-start justify-between mb-3">
                <CodeBadge color={meta.color}>P·{String(i + 1).padStart(2, "0")}</CodeBadge>
                <span className="w-6 h-px mt-2" style={{ background: meta.color }} />
              </div>
              <p className="text-[15px] text-[#0B1B2B] leading-snug font-medium">{p}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* SOLUTION */}
      <SectionShell
        doc="02 · ШИЙДЭЛ"
        title="Системийн"
        italicWord="хариулт"
        italicColor={meta.color}
        variant="paper-dark"
        blueprint
      >
        <div className="bg-white border border-[#E2DDD2] p-8 lg:p-12 max-w-4xl">
          <p className="text-[18px] lg:text-[20px] text-[#0B1B2B] leading-relaxed font-display">
            {solution}
          </p>
          <div className="mt-8 pt-6 border-t border-[#E2DDD2] flex items-center justify-between flex-wrap gap-3">
            <CodeBadge color={meta.color}>SOLUTION · {finalCode}</CodeBadge>
            <span className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider">
              MNS · ГОСТ · GB · ISO compliant
            </span>
          </div>
        </div>
      </SectionShell>

      {/* FEATURES */}
      <SectionShell
        doc="03 · БОЛОМЖУУД"
        title="Үндсэн"
        italicWord="модулиуд"
        italicColor={meta.color}
        variant="ink"
        blueprint
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {features.map((f, i) => (
            <div key={i} className="bg-[#0B1B2B] hover:bg-[#14304F] transition p-7 group">
              <div className="flex items-center justify-between mb-5">
                <CodeBadge color="#E5A923">
                  F·{String(i + 1).padStart(2, "0")}
                </CodeBadge>
                <span
                  className="font-mono-tech text-[10px]"
                  style={{ color: meta.color }}
                >
                  {finalCode}
                </span>
              </div>
              <h3 className="font-display text-xl text-white leading-tight mb-3">
                {f.title}
              </h3>
              <div className="h-px w-10 mb-4" style={{ background: meta.color }} />
              <p className="text-[13px] text-white/60 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* AUDIENCES */}
      <SectionShell
        doc="04 · ХЭН ХЭРЭГЛЭХ"
        title="Хэрэглэгчийн"
        italicWord="бүлгүүд"
        italicColor={meta.color}
      >
        <div className="flex flex-wrap gap-px bg-[#E2DDD2] border border-[#E2DDD2] p-px">
          {audiences.map((a, i) => (
            <div
              key={a}
              className="bg-paper px-5 py-3 flex items-center gap-3"
            >
              <CodeBadge color={meta.color}>
                A·{String(i + 1).padStart(2, "0")}
              </CodeBadge>
              <span className="text-[14px] text-[#0B1B2B]">{a}</span>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* EXECUTION LINK */}
      <SectionShell
        doc="05 · УЯЛДАА"
        title="Execution-тэй"
        italicWord="холболт"
        italicColor={meta.color}
        variant="paper-dark"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2DDD2] p-8">
              <SectionMark color={meta.color}>INTEGRATION · 001</SectionMark>
              <p className="mt-5 text-[16px] text-[#2A3949] leading-relaxed">
                {executionLink}
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="arch-card bg-white p-7">
              <div className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0] mb-4">
                Холбогдох модулиуд
              </div>
              <div className="space-y-2">
                {flatProducts
                  .filter((product) => product.fullCode !== finalCode)
                  .slice(0, 5)
                  .map((product) => (
                    <Link
                      key={product.fullCode}
                      href={product.href}
                      className="flex items-center justify-between px-3 py-2.5 border border-[#E2DDD2] hover:border-[#0B1B2B] hover:bg-paper transition group"
                    >
                      <div className="flex items-center gap-3">
                        <CodeBadge color="#1F4B7A">{product.fullCode}</CodeBadge>
                        <span className="text-[13px] text-[#0B1B2B]">{product.label}</span>
                      </div>
                      <span className="font-mono-tech text-[12px] text-[#8A93A0] group-hover:text-[#C4501E]">
                        →
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* CTA */}
      <CTABand
        doc="06 · ЭХЛЭЛ"
        title="Энэ модулийг"
        italicWord={ctaText.toLowerCase()}
        italicColor={meta.color}
        subtitle="Пилот хэрэгжүүлэлт, демо болон хамтын ажиллагааны санал хүлээн авч байна."
        primary={{ href: "/pilot", label: ctaText }}
        secondary={{ href: "/ecosystem", label: "Экосистемийг үзэх" }}
        link={{ href: "/dashboard", label: "Самбарыг үзэх" }}
      />
    </>
  );
}
