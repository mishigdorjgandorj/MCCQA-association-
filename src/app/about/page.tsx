import type { Metadata } from "next";
import { PageHero, SectionShell, CodeBadge, CTABand, ArchCard } from "@/components/arch";
import { productCodeSummary, totalProducts } from "@/lib/product-catalog";

export const metadata: Metadata = {
  title: "Бидний тухай — MCCQA",
  description:
    "MCCQA — Барилгын салбарын мэдлэгийн дэд бүтцийг бүтээж буй хараат бус инженер-инжиниринг тогтолцоо.",
};

const principles = [
  {
    code: "PR·01",
    title: "Дэд бүтэц шиг бодох",
    desc: "Програм биш — суурь. Дэд бүтэц нь хэн нэгний эзэмшилд биш, нийтийн ашиглалтад зориулагдана.",
  },
  {
    code: "PR·02",
    title: "Стандартын дээр стандарт биш",
    desc: "MNS, ISO, EC-ийг сольдоггүй — холбож, орчуулж, хүртээмжтэй болгодог давхарга.",
  },
  {
    code: "PR·03",
    title: "Engineer-first",
    desc: "Маркетингийн bullet biş, инженерийн бодит ажлын logic-аар бүтсэн.",
  },
  {
    code: "PR·04",
    title: "Open by design",
    desc: "API · OmniClass-aware · IFC · ISO 19650 — нэг ч давхарга lock-in биш.",
  },
  {
    code: "PR·05",
    title: "Үргэлжлэх бүтэц",
    desc: "Богино кампанит ажил биш. Дараагийн баг, дараагийн үе үргэлжлүүлж ажиллах боломжтой бүтэц.",
  },
  {
    code: "PR·06",
    title: "Цөөн худалдаа, олон үнэ цэн",
    desc: "Бид зураг гоё хийдэг бус — салбарын ажил гүйцэтгэдэг тогтолцоо бүтээдэг.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        doc="ABOUT · 001"
        rev="REV 04 · 2026.04"
        mark="БАЙГУУЛЛАГА · ЗАХИРЛЫН ҮГ · ЗАРЧИМ · БАГ"
        title="Массбетон Барилгын"
        italicWord="Чанарын Холбоо"
        italicColor="#C4501E"
        subtitle="MCCQA — Монголын барилгын салбарын чанар, стандарт, мэдлэгийг нэгтгэх зорилготой мэргэжлийн холбоо. Дүрэм биш — ажилладаг тогтолцоо. Бид чанар, стандарт, мэдлэгт суурилсан барилгын салбарын нэгдсэн экосистемийг хөгжүүлж байна."
        spec={[
          { k: "Үүсгэн", v: "2026", sub: "Улаанбаатар · Mongolia" },
          { k: "Хэлбэр", v: "ХОЛБОО", sub: "Professional · Non-profit" },
          { k: "Чиглэл", v: "INF", sub: "Knowledge Infrastructure" },
        ]}
      />

      {/* FOREWORD — Director's letter */}
      <SectionShell
        doc="01 · ЗАХИРЛЫН ҮГ"
        title="Хүндэт"
        italicWord="хамтрагч маань —"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="bg-white border border-[#E2DDD2] p-8 lg:p-12 relative">
              <div className="absolute -top-3 left-6 px-3 bg-paper">
                <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#1F4B7A]">
                  FOREWORD · 001 / 2026.04.20
                </span>
              </div>

              <div className="space-y-5 text-[16px] lg:text-[17px] text-[#2A3949] leading-[1.75] max-w-2xl">
                <p>
                  Барилгын салбар бол улсын дэд бүтцийн нурууг хариуцдаг ажил. Гэвч тэр ажлын{" "}
                  <span className="font-semibold text-[#0B1B2B]">мэдлэг — нэр томьёо, ангилал, чанарын шалгуур, гэрээний клауз — олон жилийн турш цаасан дээр л үлдсээр</span>{" "}
                  ирсэн.
                </p>
                <p>
                  <span className="font-semibold text-[#0B1B2B]">
                    Массбетон Барилгын Чанарын Холбоо
                  </span>{" "}
                  нь энэ бодит асуудлыг шийдэхээр үүсгэн байгуулагдсан. Бид зөвхөн зөвлөмж гаргадаг байгууллага биш — салбарын чанарын тогтолцоог{" "}
                  <span className="italic text-[#1F4B7A]">бодитоор ажилладаг</span>{" "}
                  систем болгож хувиргахаар хөгжүүлэлт хийдэг.
                </p>
                <p>
                  Энэхүү платформ дээрх <span className="font-semibold">{totalProducts} бүтээгдэхүүн</span> нь манай холбооны өөрсдийн хөгжүүлж буй модулиуд:{" "}
                  <span className="font-mono-tech text-[14px] text-[#1F4B7A]">L01·TRM</span>{" "}
                  нэр томьёоны толиос эхлээд{" "}
                  <span className="font-mono-tech text-[14px] text-[#C4501E]">L03·EXE</span>{" "}
                  гүйцэтгэлийн платформ хүртэл — бүгд нэг логикоор холбогдсон.
                </p>
                <p>
                  Бид өндөр стандарт тогтоож, түүнийгээ хэрэгжүүлдэг —{" "}
                  <span className="italic text-[#C4501E]">хэрэглэгч өөрөө шинэхэн ажиглагч</span>{" "}
                  байсан ч систем нь бэлэн, тогтвортой, хэрэглэхэд хялбар байх ёстой гэсэн зарчмаар ажиллана. Энэ бол бидний холбооны эхний жилийн ажлын үр дүн.
                </p>
                <p className="font-display italic text-[20px] text-[#0B1B2B] pt-3">
                  Танай төсөлд, танай багт, танай байгууллагад энэ систем хэрэгтэй болохыг хүсэн ерөөе.
                </p>
              </div>

              {/* signature */}
              <div className="mt-10 pt-7 border-t border-[#C9C2B2] flex items-end justify-between flex-wrap gap-4">
                <div>
                  <div className="font-display italic text-[24px] text-[#0B1B2B] leading-tight">
                    Гүйцэтгэх захирал
                  </div>
                  <div className="font-mono-tech text-[11px] tracking-[0.15em] uppercase text-[#8A93A0] mt-2">
                    Массбетон Барилгын Чанарын Холбоо
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider">
                    SIGNED · 2026.04.20
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider mt-1">
                    Улаанбаатар · MN
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* sidebar facts */}
          <div className="lg:col-span-4">
            <div className="arch-card bg-white p-6 sticky top-32">
              <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
                ORG · FACTS
              </span>

              <div className="mt-5 space-y-4">
                {[
                  { k: "Бүрэн нэр", v: "Массбетон Барилгын Чанарын Холбоо" },
                  { k: "Англиар", v: "Mass Concrete Construction Quality Association" },
                  { k: "Богино", v: "MCCQA" },
                  { k: "Үүссэн", v: "2026" },
                  { k: "Хэлбэр", v: "Мэргэжлийн холбоо · Non-profit" },
                  { k: "Гол чиглэл", v: "Барилгын чанар · Стандарт · Knowledge Infrastructure" },
                  { k: "Бүтээгдэхүүн", v: `${totalProducts} модуль (${productCodeSummary})` },
                  { k: "Байршил", v: "Улаанбаатар · Монгол" },
                ].map((f) => (
                  <div key={f.k} className="border-b border-[#E2DDD2] pb-3 last:border-0">
                    <div className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
                      {f.k}
                    </div>
                    <div className="text-[14px] text-[#0B1B2B] mt-1 leading-snug">{f.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* MISSION + VISION */}
      <SectionShell
        doc="02 · ЗОРИЛГО · АЛСЫН ХАРАА"
        title="Бидний"
        italicWord="чиглэл"
        variant="ink"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          <div className="bg-[#0B1B2B] p-8 lg:p-10">
            <CodeBadge color="#E5A923">MISSION · 001</CodeBadge>
            <h3 className="font-display text-3xl text-white mt-4 mb-4">Зорилго</h3>
            <div className="h-px w-12 bg-[#E5A923] mb-5" />
            <p className="text-[16px] text-white/80 leading-relaxed">
              Барилгын салбарын чанар, стандарт, мэдлэгийг нэг тогтолцоонд нэгтгэн, инженер бүрд хүртээмжтэй, traceable, дахин ашиглагдах хэлбэрээр хүргэх.
            </p>
          </div>
          <div className="bg-[#0B1B2B] p-8 lg:p-10">
            <CodeBadge color="#E5A923">VISION · 001</CodeBadge>
            <h3 className="font-display text-3xl text-white mt-4 mb-4">Алсын хараа</h3>
            <div className="h-px w-12 bg-[#E5A923] mb-5" />
            <p className="text-[16px] text-white/80 leading-relaxed">
              Ойрын жилүүдэд Монголын барилгын салбарын мэдлэгийн суурь нь инженерүүдийн өдөр тутмын ажилд ашиглагддаг, нээлттэй, үргэлж хөгжих тогтолцоо болно.
            </p>
          </div>
        </div>
      </SectionShell>

      {/* MANIFESTO */}
      <SectionShell
        doc="03 · МАНИФЕСТ"
        title="Бид яагаад"
        italicWord="энэ тогтолцоог босгож байна"
        intro="Барилгын салбар Монголд жил бүр тэрбум доллараар хэмжигдэх ажил хийдэг — гэхдээ тэр ажлын мэдлэг бараг бүгд PDF, Word дотор гацдаг. Бид үүнийг өөрчилнө."
        blueprint
      >
        <div className="bg-white border border-[#E2DDD2] p-8 lg:p-14 max-w-5xl">
          <div className="font-display text-[28px] lg:text-[40px] text-[#0B1B2B] leading-[1.2] space-y-6">
            <p>
              Барилга бол хувь хүний ажил{" "}
              <span className="italic text-[#C4501E]">биш</span> — нийгмийн ажил.
            </p>
            <p>
              Нэг инженерийн мэдлэг нөгөө инженерт{" "}
              <span className="italic text-[#1F4B7A]">үргэлжлэх</span> ёстой.
            </p>
            <p>
              Нэг төслийн сургамж дараагийн төсөлд{" "}
              <span className="italic text-[#2D7A5F]">хадгалагдах</span> ёстой.
            </p>
            <p>
              Нэг үеийн стандарт дараагийн үеийн{" "}
              <span className="italic text-[#E5A923]">суурь</span> болох ёстой.
            </p>
          </div>
          <div className="mt-10 pt-6 border-t border-[#E2DDD2] flex items-center justify-between">
            <CodeBadge>MANIFESTO · 001 / 2026</CodeBadge>
            <span className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider">
              MCCQA TEAM
            </span>
          </div>
        </div>
      </SectionShell>

      {/* PRINCIPLES */}
      <SectionShell
        doc="04 · ЗАРЧИМ"
        title="6 үндсэн"
        italicWord="зарчим"
        variant="paper-dark"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((p) => (
            <ArchCard key={p.code} className="p-7">
              <div className="flex items-center justify-between mb-5">
                <CodeBadge>{p.code}</CodeBadge>
                <span className="w-8 h-px bg-[#0B1B2B]" />
              </div>
              <h3 className="font-display text-xl text-[#0B1B2B] leading-tight mb-3">
                {p.title}
              </h3>
              <p className="text-[14px] text-[#5B6878] leading-relaxed">{p.desc}</p>
            </ArchCard>
          ))}
        </div>
      </SectionShell>

      {/* TEAM */}
      <SectionShell
        doc="05 · БАГ"
        title="Хэн"
        italicWord="бүтээж байна?"
        variant="ink"
        intro="MCCQA нь мэргэжлийн инженерүүд, software архитектор, AI судлаачдын хамтарсан баг."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {[
            { code: "T·01", role: "Engineering", desc: "Барилгын инженер, BIM, scope, гэрээ, QA/QC мэргэжилтнүүд" },
            { code: "T·02", role: "Software", desc: "Distributed systems, graph database, AI/ML архитекторууд" },
            { code: "T·03", role: "Standards", desc: "MNS, ISO, EC, OmniClass нийцлийн зөвлөхүүд" },
          ].map((t) => (
            <div key={t.code} className="bg-[#0B1B2B] p-8">
              <CodeBadge color="#E5A923">{t.code}</CodeBadge>
              <h3 className="font-display text-2xl text-white mt-4 mb-3">
                {t.role}
              </h3>
              <div className="h-px w-10 bg-[#E5A923] mb-4" />
              <p className="text-[14px] text-white/70 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <CTABand
        doc="06 · ХАМТРАХ"
        title="Бидэнтэй"
        italicWord="нэгдэх"
        subtitle="Пилот хэрэглэгч, инженер-эксперт, partner байгууллагын хувьд бидэнтэй холбогдоорой."
        primary={{ href: "/pilot", label: "Холбогдох" }}
        secondary={{ href: "/initiative-100", label: "Алсын чиглэл" }}
        link={{ href: "/ecosystem", label: "Экосистем" }}
      />
    </>
  );
}
