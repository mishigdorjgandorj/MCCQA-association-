import type { Metadata } from "next";
import UseCasePageTemplate from "@/components/UseCasePageTemplate";

export const metadata: Metadata = {
  title: "Хувь инженер — MCCQA",
  description:
    "Хурдан судлах, баримт бичиг боловсруулах, AI туслалцаатай draft гаргах ажлын орчин — хувь инженерт зориулсан.",
};

export default function EngineersPage() {
  return (
    <UseCasePageTemplate
      code="U·01"
      title="Хувь инженер"
      subtitle="Олон өдрийн ажлыг хэдэн цагт. AI туслалцаатай мэргэжлийн орчинд хурдан судлах, draft гаргах, мэдлэг хуримтлуулах."
      intro="Инженерийн өдөр тутмын ажил — нэр томьёо хайх, стандарт нэгтгэх, спецификаци бичих, гэрээ боловсруулах — нэг ажлын талбарт нэгдсэн ба AI-аар хурдасгасан."
      features={[
        { title: "Хурдан судалгаа", desc: "Нэр томьёо, ангилал, стандартыг нэг дороос хайж олох graph" },
        { title: "AI-туслах draft", desc: "Spec, method statement, scope-ийн төслийн draft хурдан гаргах" },
        { title: "Олон стандартын тэгшитгэл", desc: "MNS · ASTM · ГОСТ · GB · ISO зэрэгцүүлэн ашиглах" },
        { title: "Хоёр хэлний ажил", desc: "Монгол / Англи хэл дээр баримт бичиг — context-aware translation" },
        { title: "Personal workspace", desc: "Өөрийн ажлын орчин, хадгалсан загвар, түүх, snippet" },
        { title: "Мэдлэг хуримтлуулах", desc: "Сурсан зүйлсээ дахин ашиглах хувийн knowledge base" },
      ]}
      workflow={[
        { code: "01", label: "Хайлт", val: "TRM/CLS query", color: "#1F4B7A" },
        { code: "02", label: "Reference", val: "MNS·ASTM сонголт", color: "#1F4B7A" },
        { code: "03", label: "Draft", val: "AI spec generate", color: "#2D7A5F" },
        { code: "04", label: "Хяналт", val: "Inline review", color: "#2D7A5F" },
        { code: "05", label: "Хүлээлгэх", val: "Export · PDF/DOCX", color: "#C4501E" },
      ]}
      outcomes={[
        { metric: "8x", label: "Spec боловсруулах хурд" },
        { metric: "−60%", label: "Дахин хийх ажлын хэмжээ" },
        { metric: "100%", label: "Стандартын ишлэл бүрэн" },
      ]}
      ctaText="Демо хүсэх"
    />
  );
}
