import type { Metadata } from "next";
import ProductPageTemplate from "@/components/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Ажлын цар хүрээ боловсруулах систем — MCCQA",
  description: "Тоо хэмжээ, ажлын цар хүрээ тодорхойлох, work package бэлтгэх систем",
};

export default function ScopeIntelligencePage() {
  return (
    <ProductPageTemplate
      title="Ажлын цар хүрээ боловсруулах систем"
      subtitle="Тоо хэмжээ, ажлын цар хүрээг тодорхойлох, work package бэлтгэх, handover to execution хийх систем. Техникийн шаардлагатай шууд уялдсан scope clarity engine."
      layer="Техникийн баримтжуулалтын давхарга"
      layerColor="emerald"
      code="L02·SCP"
      problem={[
        "Scope тодорхой бус — юу хамрагдаж, юу хамрагдахгүй нь тодорхойгүй",
        "Тоо хэмжээ, ажлын цар хүрээг гараар тооцоолох нь алдаатай, удаан",
        "Work package бүтэц стандартчлагдаагүй",
        "Техникийн шаардлагатай scope-ийн уялдаа алдагддаг",
      ]}
      solution="Техникийн шаардлагаас шууд тоо хэмжээ, ажлын цар хүрээ, work package гаргаж, хэрэгжилтийн давхарга руу handover хийх ажлын цар хүрээ боловсруулах систем."
      features={[
        { title: "Scope тодорхойлолт", desc: "Юу хамрагдах, хамрагдахгүйг тодорхой болгох" },
        { title: "Quantity extraction", desc: "Тоо хэмжээг шаардлагаас автоматаар гаргах" },
        { title: "Work package бүтэц", desc: "Ажлын багцуудыг стандарт бүтцээр үүсгэх" },
        { title: "Spec-linked scope", desc: "Техникийн шаардлагатай шууд холбоотой scope" },
        { title: "Handover workflow", desc: "Цар хүрээнээс хэрэгжилтийн давхарга руу шилжих урсгал" },
        { title: "Scope comparison", desc: "Scope өөрчлөлтийг хянах, харьцуулах" },
      ]}
      audiences={["Төсөвчин", "Төслийн менежер", "Захиалагч", "Гүйцэтгэгч", "Зөвлөх инженер"]}
      executionLink="Ажлын цар хүрээ боловсруулах систем нь Техникийн шаардлага боловсруулах систем болон Стандартын сангаас гарсан шаардлагууд дээр тулгуурлан ажилладаг бөгөөд гаралт нь Гэрээ боловсруулах систем, мөн Гүйцэтгэлийн платформын төслийн workflow руу шууд орно."
      ctaText="Системийн демо хүсэх"
    />
  );
}
