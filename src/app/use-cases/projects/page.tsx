import type { Metadata } from "next";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export const metadata: Metadata = {
  title: "Төслийн баг — MCCQA",
  description:
    "Шаардлага, scope, QA/QC, баримт бичгийн урсгалаа нэг дороос удирддаг төслийн баг.",
};

export default function ProjectsPage() {
  return (
    <UseCasePageTemplate
      code="U·02"
      title="Төслийн баг"
      subtitle="Шаардлага → scope → гэрээ → гүйцэтгэл → QA/QC бүгд нэг graph дотор. Багийн гишүүд ижил мэдлэгийн суурин дээр ажиллана."
      intro="Төслийн менежер, дизайнер, инженер, supervisor бүгд ижил нэр томьёо, ангилал, стандарт ашигладаг — өгөгдөл задгай биш, traceable төсөл."
      features={[
        { title: "Scope управление", desc: "WBS-тэй холбогдсон, ангилал/код суурьтай scope udirдлага" },
        { title: "Spec баг", desc: "Олон гишүүн зэрэгцэн specification боловсруулах workspace" },
        { title: "Гэрээний холболт", desc: "Spec ↔ Contract ↔ Scope clauses-ийн traceability" },
        { title: "QA/QC integration", desc: "Inspection чек MNS-027 §4.2.1 шууд линктэй" },
        { title: "Document version", desc: "Бүх баримт бичгийн REV хяналт, diff, approval" },
        { title: "Багийн governance", desc: "Дүрэм, эрх, хяналтыг төслийн түвшинд тогтоох" },
      ]}
      workflow={[
        { code: "01", label: "Setup", val: "Project + WBS", color: "#1F4B7A" },
        { code: "02", label: "Scope", val: "Ангилалтай WBS", color: "#1F4B7A" },
        { code: "03", label: "Spec", val: "Multi-spec", color: "#2D7A5F" },
        { code: "04", label: "Contract", val: "Clause sync", color: "#2D7A5F" },
        { code: "05", label: "QA/QC", val: "Inspection log", color: "#C4501E" },
      ]}
      outcomes={[
        { metric: "−45%", label: "Документ зөрчилдөөн" },
        { metric: "3.5x", label: "Багийн уялдааны хурд" },
        { metric: "100%", label: "Spec → Contract traceability" },
      ]}
      ctaText="Багийн пилот"
    />
  );
}
