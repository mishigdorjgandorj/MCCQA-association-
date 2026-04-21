import type { Metadata } from "next";
import ProductPageTemplate from "@/components/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Техникийн шаардлага боловсруулах систем — MCCQA",
  description: "Олон стандартын сонголттой, хоёр хэл дээрх техникийн шаардлага боловсруулах intelligence layer",
};

export default function SpecIntelligencePage() {
  return (
    <ProductPageTemplate
      title="Техникийн шаардлага боловсруулах систем"
      subtitle="Техникийн шаардлагыг олон стандартын сонголттой, монгол ба англи хэл дээр боловсруулах систем. UFGS зөвхөн Америкийн стандартын ишлэл дээр суурилдаг бол манай платформ UFGS, Америк, Монгол, Орос, Хятад стандартуудыг сонголтоор ашиглах боломжтой."
      layer="Техникийн баримтжуулалтын давхарга"
      layerColor="emerald"
      code="L02·SPC"
      problem={[
        "UFGS raw spec шууд ажил хэрэг дээр хэрэглэхэд хүндрэлтэй",
        "Зөвхөн нэг стандартын системд хязгаарлагддаг — Монгол нөхцөл дутагдалтай",
        "Инженерийн гараар хийх ачаалал их — requirement extraction, checklist, register",
        "Техникийн шаардлагын баримт бичиг PDF хэлбэрээр түгжигддэг",
      ]}
      solution="UFGS болон олон улсын стандартуудаас эхлэн Монгол нөхцөлд тохируулсан, олон стандартын сонголт, requirement extraction, баримт бичиг, checklist, register автоматаар үүсгэх чадвартай AI суурьтай техникийн шаардлагын engine."
      features={[
        { title: "Олон стандартын сонголт", desc: "UFGS, ASTM, МНС, ГОСТ, GB стандартуудыг сонголтоор ашиглах" },
        { title: "Хоёр хэлний authoring", desc: "Монгол/Англи хэл дээр зэрэг боловсруулах" },
        { title: "AI drafting", desc: "Хиймэл оюун ухааны тусламжтай draft шаардлага боловсруулах" },
        { title: "Requirement extraction", desc: "Шаардлагуудыг автоматаар ялгаж, бүтэцтэй болгох" },
        { title: "Checklist / Register үүсгэх", desc: "Шаардлагаас submittal, inspection, QA checklist автоматаар" },
        { title: "Стандарт, норм холбоос", desc: "Шаардлага бүрт холбогдох стандарт, норм, баримт бичгийг санал болгох" },
      ]}
      audiences={["Хувь инженер", "Зөвлөх инженер (consultant)", "Гүйцэтгэгч (contractor)", "Захиалагч (owner)", "Байгууллага"]}
      executionLink="Техникийн шаардлага боловсруулах системээс гарсан шаардлагууд нь нэр томьёо, ангилал, стандартын сантайгаа хамт шууд Ажлын цар хүрээ боловсруулах систем, Гэрээ боловсруулах систем, мөн Гүйцэтгэлийн платформ дээрх QA/QC, register, inspection, submittal workflow-руу холбогдоно."
      ctaText="Системийн демо хүсэх"
    />
  );
}
