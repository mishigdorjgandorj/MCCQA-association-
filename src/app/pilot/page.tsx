import type { Metadata } from "next";
import { PageHero, SectionShell, CodeBadge } from "@/components/arch";
import PilotForm from "./PilotForm";

type PilotPageSearchParams = {
  interest?: string | string[] | undefined;
};

type PilotPageProps = {
  searchParams?: Promise<PilotPageSearchParams> | PilotPageSearchParams;
};

const allowedInterests = new Set(["L01", "L02", "L03", "all"]);

export const metadata: Metadata = {
  title: "Пилот хүсэх — MCCQA",
  description:
    "MCCQA-ийн нэг систем эсвэл бүх давхаргад пилот хүсэлт илгээгээрэй. 48 цагийн дотор хариу.",
};

export default async function PilotPage({ searchParams }: PilotPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const interestParam = resolvedSearchParams.interest;
  const defaultInterest =
    typeof interestParam === "string" && allowedInterests.has(interestParam)
      ? interestParam
      : "";

  return (
    <>
      <PageHero
        doc="PILOT · 001"
        rev="REV 04 · 2026.04"
        mark="ЭХНИЙ 100 ХЭРЭГЛЭГЧ · 2026"
        title="Пилот"
        italicWord="хэрэглэгч"
        italicColor="#C4501E"
        subtitle="Эхний 100 пилот хэрэглэгч L01, L02, L03-аас нэг систем сонгох эсвэл бүх давхаргад хамрагдах боломжтой. Тусгай тариф, эрт хандалттай."
        spec={[
          { k: "Хариу хугацаа", v: "48H", sub: "Email confirm" },
          { k: "Хандалт", v: "FLEX", sub: "Single layer / full stack" },
          { k: "Үнэ", v: "0₮", sub: "Pilot phase" },
        ]}
      />

      {/* WHAT YOU GET */}
      <SectionShell
        doc="01 · ЮУ ОЛЖ АВАХ ВЭ"
        title="Пилот"
        italicWord="багц"
        intro="Пилот хэрэглэгч нь зөвхөн software-д хандалт авдаг бус — системийн хөгжүүлэлтийн чиглэлд оролцох эрхтэй."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
          {[
            { code: "B·01", t: "Эрт хандалт", d: "L01-L03 бүх модулийн α/β хувилбар" },
            { code: "B·02", t: "Чиглэлийн нөлөө", d: "Хэрэглэгчийн санал product roadmap-д шууд орно" },
            { code: "B·03", t: "Тусгай тариф", d: "GA-ийн дараа forever-discount тарифт" },
            { code: "B·04", t: "Direct support", d: "Engineer-to-engineer чат, demo session" },
            { code: "B·05", t: "Co-design", d: "Тулгуур кейсээ хамтран дизайн хийх боломж" },
            { code: "B·06", t: "Reference rights", d: "Та өөрийгөө founding pilot гэдгээр дурдах эрхтэй" },
          ].map((b) => (
            <div key={b.code} className="bg-white p-7">
              <div className="flex items-center justify-between mb-4">
                <CodeBadge>{b.code}</CodeBadge>
                <span className="w-6 h-px bg-[#0B1B2B]" />
              </div>
              <h3 className="font-display text-lg text-[#0B1B2B] mb-2">{b.t}</h3>
              <p className="text-[13px] text-[#5B6878] leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* FORM */}
      <SectionShell
        doc="02 · ХҮСЭЛТ"
        title="Хүсэлт"
        italicWord="бөглөх"
        variant="paper-dark"
        blueprint
        intro="Нэг систем эсвэл бүх давхаргаа сонгоод дараах формыг бөглөж илгээгээрэй. Бид 48 цагийн дотор танай имэйл рүү confirmation илгээнэ."
      >
        <div className="max-w-3xl">
          <PilotForm defaultInterest={defaultInterest} />
        </div>
      </SectionShell>

      {/* PROCESS */}
      <SectionShell
        doc="03 · ҮЕ ШАТ"
        title="Хүсэлтээс"
        italicWord="онбординг хүртэл"
        variant="ink"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10">
          {[
            { code: "S·01", t: "Хүсэлт", d: "Та формоо бөглөнө" },
            { code: "S·02", t: "Хяналт", d: "48H дотор хариу" },
            { code: "S·03", t: "Demo call", d: "Engineer-to-engineer 30 мин" },
            { code: "S·04", t: "Onboard", d: "Самбар + ажлын талбар" },
          ].map((s, i) => (
            <div key={s.code} className="bg-[#0B1B2B] p-7 relative">
              <CodeBadge color="#E5A923">{s.code}</CodeBadge>
              <div className="font-display text-4xl text-white mt-3 mb-2 leading-none">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-lg text-white mb-2">{s.t}</h3>
              <p className="text-[13px] text-white/60">{s.d}</p>
              {i < 3 && (
                <span className="hidden md:block absolute top-1/2 -right-3 z-10 font-mono-tech text-[#E5A923]">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
