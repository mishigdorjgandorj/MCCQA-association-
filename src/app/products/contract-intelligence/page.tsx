import type { Metadata } from "next";
import ProductPageTemplate from "@/components/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Гэрээ боловсруулах систем — MCCQA",
  description: "Гэрээний бүтэц, нөхцөл, шаардлагын уялдааг боловсруулах engine",
};

export default function ContractIntelligencePage() {
  return (
    <ProductPageTemplate
      title="Гэрээ боловсруулах систем"
      subtitle="Гэрээний бүтэц, нөхцөл, заалт, үүрэг хариуцлага, шаардлагын уялдааг боловсруулах engine. Техникийн шаардлага, scope-тэй холбогдсон гэрээний логик."
      layer="Техникийн баримтжуулалтын давхарга"
      layerColor="emerald"
      code="L02·CNT"
      problem={[
        "Гэрээний баримт бичиг тус тусдаа, гараар боловсруулагддаг",
        "Техникийн шаардлага, scope, гэрээний уялдаа алдагддаг",
        "Нөхцөл, заалтын давхардал, зөрчил гардаг",
        "Үүрэг хариуцлагын хуваарилалт тодорхойгүй",
      ]}
      solution="Техникийн шаардлага, scope-тэй шууд холбогдсон гэрээний template, clause logic, roles/responsibilities, linked requirements бүхий AI суурьтай гэрээ боловсруулах engine."
      features={[
        { title: "Гэрээний template", desc: "Салбарын стандарт загвар дээр тулгуурласан бүтэц" },
        { title: "Clause logic", desc: "Заалт, нөхцөлийн логик уялдаа, зөрчил шалгалт" },
        { title: "Roles & Responsibilities", desc: "Үүрэг хариуцлагын тодорхой хуваарилалт" },
        { title: "Linked requirements", desc: "Техникийн шаардлагатай шууд холбоотой гэрээний заалтууд" },
        { title: "Scope integration", desc: "Scope-тэй уялдсан гэрээний цар хүрээ" },
        { title: "Document generation", desc: "Гэрээний баримт бичиг автоматаар боловсруулах" },
      ]}
      audiences={["Захиалагч", "Гүйцэтгэгч", "Хуулийн зөвлөх", "Төслийн менежер", "Зөвлөх инженер"]}
      executionLink="Гэрээ боловсруулах систем нь Техникийн шаардлага боловсруулах систем, Ажлын цар хүрээ боловсруулах системтэй шууд холбогдож, гаралт нь Гүйцэтгэлийн платформ дээрх гэрээний удирдлага, compliance tracking, closeout workflow руу орно."
      ctaText="Системийн демо хүсэх"
    />
  );
}
