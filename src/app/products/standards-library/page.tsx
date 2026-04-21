import type { Metadata } from "next";
import ProductPageTemplate from "@/components/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Стандартын сан — MCCQA",
  description:
    "MNS, ISO, Eurocode, ГОСТ, GB зэрэг норм, стандартын ишлэл, хувилбар, traceability-г нэгтгэсэн нэгдсэн эх сан.",
};

export default function StandardsLibraryPage() {
  return (
    <ProductPageTemplate
      title="Стандартын сан"
      subtitle="Норм, стандарт, дүрэм, зааврыг зүгээр PDF байдлаар хадгалахгүй — ишлэл, хувилбар, crosswalk, нэр томьёо ба ангилалтай нь холбосон мэдлэгийн эх сан."
      layer="Суурь мэдлэгийн дэд бүтэц"
      layerColor="blue"
      code="L01·STD"
      problem={[
        "Стандартууд олон эх сурвалжид тархсан тул инженер нэг бүр гараар хайж, харьцуулж уншдаг",
        "Хуучин ба шинэ хувилбаруудын ялгаа тодорхой биш — аль заалт хүчинтэйг мэдэхэд хүндрэлтэй",
        "MNS, ISO, Eurocode, ГОСТ зэрэг стандартуудын уялдаа, cross-reference бараг байхгүй",
        "Spec, contract, QA/QC дээр стандартын заалтыг ишлэх ажил дахин дахин гараар хийгддэг",
      ]}
      solution="MCCQA-ийн Стандартын сан нь барилгын норм, стандарт, дүрэм, зааврыг clause-level бүтэцтэй, version-aware, citation-ready хэлбэрээр хадгалж, нэр томьёо, ангилал, спецификаци, гэрээ, гүйцэтгэлийн workflow-тэй нэг graph дотор холбоно."
      features={[
        { title: "Version control", desc: "Стандарт бүрийн хүчинтэй хувилбар, шинэчлэл, өөрчлөлтийн түүхийг хадгална" },
        { title: "Clause-level graph", desc: "Бүлэг, заалт, ишлэл бүр тусдаа node болж traceability үүсгэнэ" },
        { title: "Cross-standard mapping", desc: "MNS, ISO, Eurocode, ГОСТ, GB хоорондын уялдаа ба equivalent заалтууд" },
        { title: "Citation snippets", desc: "Spec, contract, checklist-д шууд ашиглах citation-ready ишлэлүүд" },
        { title: "Нэр томьёо, ангиллын холбоос", desc: "Стандартын заалт бүр нэр томьёо, объектын ангилалтай холбогдоно" },
        { title: "AI-ready хайлт", desc: "Код, түлхүүр үг, заалтын утга, хэрэглээний нөхцлөөр intelligent search" },
      ]}
      audiences={[
        "Хувь инженер",
        "Зөвлөх инженер",
        "Чанарын менежер",
        "Төслийн баг",
        "Стандартын байгууллага",
        "Их сургууль",
      ]}
      executionLink="Стандартын сан нь Нэр томьёоны толь ба Ангиллын системийг техникийн шаардлага, гэрээ, QA/QC workflow-тэй холбодог reference backbone юм. Энэ сангүйгээр spec-driven execution нь ишлэл, version, traceability-ийн бат бөх суурьгүй үлдэнэ."
      ctaText="Сангийн демо хүсэх"
    />
  );
}