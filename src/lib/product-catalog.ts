export interface ProductItem {
  code: string;
  label: string;
  shortLabel: string;
  href: string;
  desc: string;
}

export interface ProductLayer {
  num: "L01" | "L02" | "L03";
  title: string;
  en: string;
  desc: string;
  color: string;
  items: ProductItem[];
}

export const productLayers: ProductLayer[] = [
  {
    num: "L01",
    title: "Суурь мэдлэгийн дэд бүтэц",
    en: "Knowledge Infrastructure",
    desc: "Барилгын салбарын нэгдсэн хэл, код, стандартын эх бүтэц",
    color: "#1F4B7A",
    items: [
      {
        code: "TRM",
        label: "Нэр томьёоны толь",
        shortLabel: "Нэр томьёо",
        href: "/products/terminology",
        desc: "Барилгын салбарын нэгдсэн хэлний суурь",
      },
      {
        code: "CLS",
        label: "Ангиллын систем",
        shortLabel: "Ангилал",
        href: "/products/classification",
        desc: "Нэгдсэн ангилал, кодчилол",
      },
      {
        code: "STD",
        label: "Стандартын сан",
        shortLabel: "Стандартын сан",
        href: "/products/standards-library",
        desc: "Норм, стандартын эх сурвалж",
      },
    ],
  },
  {
    num: "L02",
    title: "Техникийн баримтжуулалтын давхарга",
    en: "Technical Documentation Layer",
    desc: "Инженерийн мэдлэгийг баримт болгож хувиргах хөдөлгүүр",
    color: "#2D7A5F",
    items: [
      {
        code: "SPC",
        label: "Техникийн шаардлага боловсруулах систем",
        shortLabel: "Тех. шаардлага",
        href: "/products/specification-intelligence",
        desc: "Техникийн шаардлага боловсруулах",
      },
      {
        code: "SCP",
        label: "Ажлын цар хүрээ боловсруулах систем",
        shortLabel: "Цар хүрээ",
        href: "/products/scope-intelligence",
        desc: "Ажлын цар хүрээ боловсруулах",
      },
      {
        code: "CNT",
        label: "Гэрээ боловсруулах систем",
        shortLabel: "Гэрээ",
        href: "/products/contract-intelligence",
        desc: "Гэрээ боловсруулах",
      },
    ],
  },
  {
    num: "L03",
    title: "Хэрэгжилтийн давхарга",
    en: "Implementation Layer",
    desc: "Мэдлэгийг ажил болгож хувиргадаг гүйцэтгэлийн систем",
    color: "#C4501E",
    items: [
      {
        code: "EXE",
        label: "Гүйцэтгэлийн платформ",
        shortLabel: "Гүйцэтгэл",
        href: "/products/execution-platform",
        desc: "Гүйцэтгэлийн бүрэн удирдлага",
      },
    ],
  },
];

export const flatProducts = productLayers.flatMap((layer) =>
  layer.items.map((item) => ({
    ...item,
    layerNum: layer.num,
    layerTitle: layer.title,
    layerEn: layer.en,
    layerColor: layer.color,
    fullCode: `${layer.num}·${item.code}`,
  })),
);

export const totalProducts = flatProducts.length;
export const productCountLabel = String(totalProducts).padStart(2, "0");
export const productCodeSummary = flatProducts.map((product) => product.code).join("·");
export const productRouteList = flatProducts.map((product) => product.href);
