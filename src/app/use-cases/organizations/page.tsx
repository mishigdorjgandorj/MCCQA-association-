import type { Metadata } from "next";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export const metadata: Metadata = {
  title: "Байгууллага — MCCQA",
  description:
    "Өөрийн стандарт, template, мэдлэгийн сан, governance-оо тогтоодог байгууллагад зориулсан үе шат.",
};

export default function OrganizationsPage() {
  return (
    <UseCasePageTemplate
      code="U·03"
      title="Байгууллага"
      subtitle="Компанийн өөрийн нэр томьёо, стандартын тайлбар, гэрээний template, knowledge base — байгууллагын үндсэн хөрөнгө."
      intro="Зөвлөх, гүйцэтгэгч, захиалагч байгууллагууд өөрсдийн governance-ийг үндэсний болон олон улсын стандартын дээр давхарлан тогтоодог."
      features={[
        { title: "Корпорат нэр томьёо", desc: "Байгууллагын дотоод нэр томьёо, маркетингийн нэрс, branded glossary" },
        { title: "Стандартын overlay", desc: "MNS дээр компанийн дотоод чанарын шалгуурыг давхарлах" },
        { title: "Template сан", desc: "Гэрээ, ToR, scope, BoQ template-уудын төв сан" },
        { title: "Знание мажиргэх", desc: "Төсөл бүрээс хуримтлагдсан мэдлэгийг автоматжуулах" },
        { title: "Governance", desc: "Эрх, хяналт, approval workflow, audit trail" },
        { title: "API + integration", desc: "ERP, BIM, document management системтэй холбогдох" },
      ]}
      workflow={[
        { code: "01", label: "Onboard", val: "Org tenant", color: "#1F4B7A" },
        { code: "02", label: "Glossary", val: "Branded TRM", color: "#1F4B7A" },
        { code: "03", label: "Templates", val: "Org library", color: "#2D7A5F" },
        { code: "04", label: "Govern", val: "Roles · audit", color: "#2D7A5F" },
        { code: "05", label: "Scale", val: "Multi-project", color: "#C4501E" },
      ]}
      outcomes={[
        { metric: "1×", label: "Нэг удаа тогтоосон governance" },
        { metric: "∞", label: "Дахин ашиглагдах template" },
        { metric: "СУУРЬ", label: "Институцийн мэдлэгийн суурь" },
      ]}
      ctaText="Байгууллагын демо"
    />
  );
}
