import {
  PageHero,
  SectionShell,
  CodeBadge,
  CTABand,
  FlowDiagram,
  type FlowStep,
} from "@/components/arch";
import { productCountLabel } from "@/lib/product-catalog";

export interface UseCasePageProps {
  code: string; // e.g. U·01
  title: string;
  subtitle: string;
  intro: string;
  features: { title: string; desc: string }[];
  workflow: FlowStep[];
  outcomes: { metric: string; label: string }[];
  ctaText?: string;
}

export default function UseCasePageTemplate({
  code,
  title,
  subtitle,
  intro,
  features,
  workflow,
  outcomes,
  ctaText = "Демо хүсэх",
}: UseCasePageProps) {
  return (
    <>
      <PageHero
        doc={`USE CASE · ${code}`}
        rev="REV 04 · 2026.04"
        mark={<span style={{ color: "#1F4B7A" }}>{code} — ХЭРЭГЛЭГЧИЙН ҮЕ ШАТ</span>}
        title={title}
        subtitle={subtitle}
        spec={[
          { k: "Код", v: code, sub: "Audience profile" },
          { k: "Үе шат", v: "α", sub: "Pilot · 2026" },
          { k: "Модулиуд", v: productCountLabel, sub: "L01 — L03" },
        ]}
      />

      {/* INTRO + FEATURES */}
      <SectionShell
        doc="01 · ҮНЭ ЦЭНЭ"
        title="Юу"
        italicWord="өгөх вэ?"
        intro={intro}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
          {features.map((f, i) => (
            <div key={f.title} className="bg-white p-7">
              <div className="flex items-center justify-between mb-4">
                <CodeBadge color="#1F4B7A">F·{String(i + 1).padStart(2, "0")}</CodeBadge>
                <span className="w-6 h-px bg-[#1F4B7A]" />
              </div>
              <h3 className="font-display text-xl text-[#0B1B2B] leading-tight mb-2">
                {f.title}
              </h3>
              <p className="text-[13px] text-[#5B6878] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* WORKFLOW */}
      <SectionShell
        doc="02 · АЖЛЫН УРСГАЛ"
        title="Хэрэглээний"
        italicWord="алхмууд"
        variant="paper-dark"
        blueprint
        intro="Дунджаар нэг хэрэглэгчийн үндсэн ажлын зам — нэр томьёо хайхаас эхлээд хүлээлгэж өгөх хүртэл."
      >
        <FlowDiagram
          title={`WORKFLOW · ${code}`}
          steps={workflow}
          variant="paper-dark"
        />
      </SectionShell>

      {/* OUTCOMES */}
      <SectionShell
        doc="03 · ҮР ДҮН"
        title="Хэмжигдэх"
        italicWord="үр дүн"
        variant="ink"
        blueprint
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {outcomes.map((o, i) => (
            <div key={o.label} className="bg-[#0B1B2B] p-8">
              <CodeBadge color="#E5A923">M·{String(i + 1).padStart(2, "0")}</CodeBadge>
              <div className="font-display text-5xl lg:text-6xl text-white mt-4 mb-3 leading-none">
                {o.metric}
              </div>
              <div className="h-px w-10 bg-[#E5A923] mb-3" />
              <p className="text-[14px] text-white/70 leading-snug">{o.label}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* CTA */}
      <CTABand
        doc="04 · ЭХЛЭЛ"
        title={`${title} —`}
        italicWord="одоо туршаарай"
        subtitle="Пилот хэрэглэгч болж энэ үе шатны бүх боломжийг шууд туршаарай."
        primary={{ href: "/pilot", label: ctaText }}
        secondary={{ href: "/ecosystem", label: "Экосистем" }}
        link={{ href: "/dashboard", label: "Самбарыг үзэх" }}
      />
    </>
  );
}
