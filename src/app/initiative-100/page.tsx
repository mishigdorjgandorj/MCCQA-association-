import type { Metadata } from "next";
import { PageHero, SectionShell, CodeBadge, CTABand } from "@/components/arch";

export const metadata: Metadata = {
  title: "Алсын чиглэл — MCCQA",
  description:
    "MCCQA-ийн үе шаттай хөгжлийн чиглэл: өнөөдрийн хэрэгцээг шийдэх суурь, дараагийн шатны тэлэлт.",
};

export default function Initiative100Page() {
  return (
    <>
      <PageHero
        doc="ЧИГЛЭЛ · 001"
        rev="REV 04 · 2026.04"
        mark="2026 → 2030+ · ҮЕ ШАТТАЙ"
        title="Алсын"
        italicWord="чиглэл"
        italicColor="#E5A923"
        variant="ink"
        subtitle="Хэт алсын амлалт биш — өнөөдрийн асуудлыг шийдэх сууриа тавиад, дараагийн шатанд салбарын хэмжээнд тэлэх хөгжлийн чиглэл."
        spec={[
          { k: "Эхлэл", v: "2026", sub: "Суурь үе" },
          { k: "Хандлага", v: "ҮЕ ШАТ", sub: "Бодит хэрэгжилт" },
          { k: "Хүрээ", v: "2030+", sub: "Аажим тэлэлт" },
        ]}
      />

      {/* WHY PHASED */}
      <SectionShell
        doc="01 · ЯАГААД ҮЕ ШАТТАЙ ВЭ?"
        title="Нэг дор"
        italicWord="биш"
        intro="Барилгын салбарын тогтолцоо нэг удаагийн launch-аар өөрчлөгдөхгүй. Сууриа зөв тавьж, дараагийн шат бүр дээр баталгаажих ёстой."
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[#E2DDD2] border border-[#E2DDD2]">
          {[
            {
              code: "R·01",
              year: "2026",
              title: "Суурь",
              desc: "Нэр томьёо, ангилал, стандарт, шаардлагын уялдааг эхлүүлнэ.",
            },
            {
              code: "R·02",
              year: "2027—2028",
              title: "Хэрэгжилт",
              desc: "Төслийн баримт, scope, гэрээ, гүйцэтгэлийн урсгалд системийг бодитоор ашиглаж эхэлнэ.",
            },
            {
              code: "R·03",
              year: "2030+",
              title: "Тэлэлт",
              desc: "Илүү олон байгууллага, төсөл, өгөгдлийн урсгалд тогтвортой ашиглагдах шат руу орно.",
            },
          ].map((r) => (
            <div key={r.code} className="bg-white p-8">
              <CodeBadge color="#E5A923">{r.code}</CodeBadge>
              <div className="font-display text-5xl text-[#0B1B2B] mt-4 mb-3 leading-none">
                {r.year}
              </div>
              <div className="h-px w-10 bg-[#E5A923] mb-3" />
              <h3 className="font-display text-xl text-[#0B1B2B] mb-2">{r.title}</h3>
              <p className="text-[13px] text-[#5B6878] leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* COMMITMENTS */}
      <SectionShell
        doc="02 · ҮҮРЭГ ХАРИУЦЛАГА"
        title="Бидний"
        italicWord="6 амлалт"
        italicColor="#E5A923"
        variant="ink"
        blueprint
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {[
            { code: "C·01", title: "Open standard", desc: "Mongolian construction ontology нь нээлттэй license-тэй" },
            { code: "C·02", title: "Data portability", desc: "Хэрэглэгчийн өгөгдөл lock-in биш, бүх зүйл export-той" },
            { code: "C·03", title: "Backwards compat", desc: "Хуучин хувилбар тогтмол ажиллах баталгаа" },
            { code: "C·04", title: "Public archive", desc: "Үндсэн стандартын бүртгэл олон нийтэд нээлттэй" },
            { code: "C·05", title: "Multi-generation governance", desc: "Удирдлага нэг компани биш, олон талт зөвлөл" },
            { code: "C·06", title: "Education first", desc: "Их сургуультай хамтран дараагийн үеэ бэлтгэх" },
          ].map((c) => (
            <div key={c.code} className="bg-[#0B1B2B] p-7 hover:bg-[#14304F] transition">
              <div className="flex items-center justify-between mb-4">
                <CodeBadge color="#E5A923">{c.code}</CodeBadge>
                <span className="w-6 h-px bg-[#E5A923]" />
              </div>
              <h3 className="font-display text-xl text-white mb-2">{c.title}</h3>
              <p className="text-[13px] text-white/60 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* CALL FOR PARTNERS */}
      <SectionShell
        doc="03 · ХАМТРАГЧ"
        title="Хэн"
        italicWord="оролцох вэ?"
        intro="Энэ чиглэл нь ганц компанийн ажил биш — салбарын олон оролцогчдын хамтын ажил."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { code: "P·01", n: "Их сургууль", d: "Сургалтын хөтөлбөр, судалгаа, дараагийн үеэ бэлтгэх" },
            { code: "P·02", n: "Стандартын байгууллага", d: "MNS, салбарын холбоо, мэргэжлийн зөвлөл" },
            { code: "P·03", n: "Зөвлөх · гүйцэтгэгч", d: "Бодит ажлын кейс, feedback, тэргүүн хэрэглэгч" },
          ].map((p) => (
            <div key={p.code} className="arch-card p-7">
              <CodeBadge>{p.code}</CodeBadge>
              <h3 className="font-display text-xl text-[#0B1B2B] mt-4 mb-2">
                {p.n}
              </h3>
              <div className="h-px w-10 bg-[#0B1B2B] mb-3" />
              <p className="text-[14px] text-[#5B6878] leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      <CTABand
        doc="04 · ОРОЛЦОО"
        title="Энэ чиглэлийг"
        italicWord="хамт хэрэгжүүлье"
        italicColor="#E5A923"
        subtitle="Хэрвээ та инженер, багш, эсвэл байгууллагын удирдлага бол — энэ хөгжлийн чиглэлийн нэг хэсэг болоорой."
        primary={{ href: "/pilot", label: "Хамтрах" }}
        secondary={{ href: "/about", label: "Бидний тухай" }}
        link={{ href: "/roadmap", label: "Замын зураг" }}
      />
    </>
  );
}
