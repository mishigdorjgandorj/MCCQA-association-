import type { Metadata } from "next";
import ProductPageTemplate from "@/components/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Гүйцэтгэлийн платформ — MCCQA",
  description: "Мэдлэгийг ажил болгодог гүйцэтгэлийн систем — хувь хүн, төсөл, байгууллагын түвшинд",
};

export default function ExecutionPlatformPage() {
  return (
    <ProductPageTemplate
      title="Гүйцэтгэлийн платформ"
      subtitle="Шаардлагаас checklist, register, inspection, QA/QC, submittal, closeout хүртэлх бүрэн workflow. Энэ бол generic PM tool биш — spec-driven, requirement-linked, data-aware construction platform."
      layer="Хэрэгжилтийн давхарга"
      layerColor="amber"
      code="L03·EXE"
      problem={[
        "Одоогийн PM системүүд мэдлэггүй, generic байдаг — барилгын салбарын онцлогийг мэддэггүй",
        "Техникийн шаардлагаас workflow үүсдэггүй — бүгд гараар хийгддэг",
        "QA/QC, inspection, submittal тусдаа системүүдэд тархсан",
        "Хувь инженер, төсөл, байгууллагын хоорондын мэдлэгийн урсгал тасардаг",
      ]}
      solution="Техникийн шаардлага, цар хүрээ, гэрээ, аргачлалаас шууд checklist, register, inspection item, submittal, QA/QC workflow үүсгэж, хувь инженер, төслийн баг, байгууллагын 3 түвшинд ашиглагдах spec-driven гүйцэтгэлийн платформ."
      features={[
        { title: "Personal workspace", desc: "Хувь инженер өөрөө судлах, боловсруулах, баримт бичиг үүсгэх" },
        { title: "Project workspace", desc: "Тухайн төслийн шаардлага, төлөвлөгөө, чанар, баримт бичгийн урсгал" },
        { title: "Organization workspace", desc: "Байгууллагын мэдлэг, загвар баримт бичиг, стандарт, governance" },
        { title: "QA/QC workflow", desc: "Шаардлагад суурилсан чанарын хяналт, шалгалтын урсгал" },
        { title: "Submittal tracking", desc: "Баримт бичиг ирүүлэх, хянах, батлах урсгал" },
        { title: "Inspection & Closeout", desc: "Шалгалт, хүлээлгэн өгөх, хаах үйл ажиллагааны бүрэн дэмжлэг" },
      ]}
      audiences={["Хувь инженер", "Төслийн баг", "Гүйцэтгэгч компани", "Захиалагч", "Байгууллагын удирдлага"]}
      executionLink="Гүйцэтгэлийн платформ нь экосистемийн бусад бүх модулиудаас (Нэр томьёо, Ангилал, Стандартын сан, Техникийн шаардлага боловсруулах систем, Ажлын цар хүрээ боловсруулах систем, Гэрээ боловсруулах систем) ирсэн мэдлэг, баримт бичиг, шаардлагуудыг бодит ажил, workflow болгон хувиргадаг. Энэ бол экосистемийн хэрэгжилтийн давхарга."
      ctaText="Платформын демо хүсэх"
    />
  );
}
