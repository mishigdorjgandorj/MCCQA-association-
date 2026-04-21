import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

// ============================================================
// SectionMark — small mono code label with leading bar
// e.g. <SectionMark>03 · АРХИТЕКТУР</SectionMark>
// ============================================================
export function SectionMark({
  children,
  color = "#1F4B7A",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] uppercase ${className}`}
      style={{ color }}
    >
      <span className="inline-block w-6 h-px" style={{ background: color }} />
      {children}
    </span>
  );
}

// ============================================================
// CodeBadge — mono technical id like L01·TRM
// ============================================================
export function CodeBadge({
  children,
  color = "#1F4B7A",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={`font-mono-tech text-[11px] tracking-[0.15em] font-semibold ${className}`}
      style={{ color }}
    >
      {children}
    </span>
  );
}

// ============================================================
// ArchCard — bordered card with corner marks (uses .arch-card)
// ============================================================
export function ArchCard({
  children,
  className = "",
  href,
  style,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  style?: CSSProperties;
}) {
  const cls = `arch-card block ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} style={style}>
        {children}
      </Link>
    );
  }
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}

// ============================================================
// SpecTable — 3-up grid of K/V/sub spec cells
// ============================================================
export interface SpecItem {
  k: string;
  v: string;
  sub?: string;
  color?: string;
}

export function SpecTable({
  items,
  className = "",
}: {
  items: SpecItem[];
  className?: string;
}) {
  return (
    <div
      className={`grid gap-px bg-[#E2DDD2] border border-[#E2DDD2] ${className}`}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((s) => (
        <div key={s.k} className="bg-paper px-4 py-4">
          <div className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
            {s.k}
          </div>
          <div className="font-display text-3xl text-[#0B1B2B] mt-1 leading-none">{s.v}</div>
          {s.sub && (
            <div
              className="font-mono-tech text-[10px] mt-1 truncate"
              style={{ color: s.color || "#1F4B7A" }}
            >
              {s.sub}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ============================================================
// DimLine — architectural dimension line with optional label
// ============================================================
export function DimLine({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`dim-line ${className}`}>
      {children && <span>{children}</span>}
    </div>
  );
}

// ============================================================
// CornerMarks — 4 corner crosshair brackets (decorative)
// ============================================================
export function CornerMarks({ color = "#0B1B2B", opacity = 0.4 }: { color?: string; opacity?: number }) {
  return (
    <>
      <div
        className="absolute top-6 left-6 w-6 h-6 border-l-2 border-t-2 pointer-events-none"
        style={{ borderColor: color, opacity }}
      />
      <div
        className="absolute top-6 right-6 w-6 h-6 border-r-2 border-t-2 pointer-events-none"
        style={{ borderColor: color, opacity }}
      />
      <div
        className="absolute bottom-6 left-6 w-6 h-6 border-l-2 border-b-2 pointer-events-none"
        style={{ borderColor: color, opacity }}
      />
      <div
        className="absolute bottom-6 right-6 w-6 h-6 border-r-2 border-b-2 pointer-events-none"
        style={{ borderColor: color, opacity }}
      />
    </>
  );
}

// ============================================================
// PageHero — standard page hero with section mark + h1 + sub
// ============================================================
export function PageHero({
  doc,
  rev,
  mark,
  title,
  italicWord,
  italicColor = "#C4501E",
  subtitle,
  spec,
  children,
  variant = "paper",
}: {
  doc: string;
  rev?: string;
  mark: ReactNode;
  title: ReactNode;
  italicWord?: string;
  italicColor?: string;
  subtitle?: ReactNode;
  spec?: SpecItem[];
  children?: ReactNode;
  variant?: "paper" | "ink";
}) {
  const isInk = variant === "ink";
  return (
    <section
      className={`relative overflow-hidden border-b ${
        isInk ? "bg-[#0B1B2B] text-white border-[#0B1B2B]" : "bg-paper border-[#E2DDD2]"
      }`}
    >
      <div className={`absolute inset-0 pointer-events-none ${isInk ? "opacity-[0.06]" : "opacity-60"}`}>
        <div className={isInk ? "w-full h-full" : "w-full h-full bg-blueprint"} />
      </div>
      <CornerMarks color={isInk ? "#FFFFFF" : "#0B1B2B"} opacity={isInk ? 0.25 : 0.4} />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 lg:pt-20 pb-14 lg:pb-20">
        <div className="flex items-center gap-3 mb-6">
          <SectionMark color={isInk ? "#E5A923" : "#1F4B7A"}>{doc}</SectionMark>
          {rev && (
            <span
              className={`font-mono-tech text-[10px] ${isInk ? "text-white/40" : "text-[#8A93A0]"}`}
            >
              {rev}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className={`font-mono-tech text-[11px] tracking-[0.15em] uppercase mb-4 ${isInk ? "text-white/50" : "text-[#8A93A0]"}`}>
              {mark}
            </div>
            <h1
              className={`font-display text-[40px] sm:text-[56px] lg:text-[72px] leading-[1.0] tracking-tight font-medium ${
                isInk ? "text-white" : "text-[#0B1B2B]"
              }`}
            >
              {italicWord ? (
                <>
                  {title}{" "}
                  <span className="relative inline-block">
                    <span className="italic" style={{ color: italicColor }}>
                      {italicWord}
                    </span>
                  </span>
                </>
              ) : (
                title
              )}
            </h1>
            {subtitle && (
              <p
                className={`mt-7 text-[17px] lg:text-[18px] leading-relaxed max-w-2xl ${
                  isInk ? "text-white/70" : "text-[#2A3949]"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>

          {children && <div className="lg:col-span-4">{children}</div>}
        </div>

        {spec && spec.length > 0 && <SpecTable items={spec} className="mt-12 max-w-3xl" />}
      </div>
    </section>
  );
}

// ============================================================
// SectionShell — standard inner section wrapper
// ============================================================
export function SectionShell({
  doc,
  title,
  italicWord,
  italicColor = "#C4501E",
  intro,
  variant = "paper",
  children,
  blueprint = false,
}: {
  doc: string;
  title: ReactNode;
  italicWord?: string;
  italicColor?: string;
  intro?: ReactNode;
  variant?: "paper" | "paper-dark" | "ink";
  children: ReactNode;
  blueprint?: boolean;
}) {
  const bgClass =
    variant === "ink"
      ? "bg-[#0B1B2B] text-white"
      : variant === "paper-dark"
      ? "bg-paper-dark"
      : "bg-paper";
  const isInk = variant === "ink";
  return (
    <section className={`relative py-20 lg:py-28 overflow-hidden ${bgClass}`}>
      {blueprint && (
        <div
          className={`absolute inset-0 pointer-events-none ${
            isInk ? "opacity-[0.04]" : "opacity-30"
          } ${variant === "paper-dark" ? "opacity-40" : ""} bg-blueprint-fine`}
        />
      )}
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-5">
            <SectionMark color={isInk ? "#E5A923" : "#1F4B7A"}>{doc}</SectionMark>
            <h2
              className={`font-display text-4xl lg:text-5xl leading-[1.05] mt-4 ${
                isInk ? "text-white" : "text-[#0B1B2B]"
              }`}
            >
              {title}
              {italicWord && (
                <>
                  {" "}
                  <span className="italic" style={{ color: italicColor }}>
                    {italicWord}
                  </span>
                </>
              )}
            </h2>
          </div>
          {intro && (
            <div className="lg:col-span-7 lg:pt-2">
              <p
                className={`text-[17px] leading-relaxed ${
                  isInk ? "text-white/70" : "text-[#2A3949]"
                }`}
              >
                {intro}
              </p>
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

// ============================================================
// FlowDiagram — horizontal pipeline with arrows between cells
// ============================================================
export interface FlowStep {
  code: string;
  label: string;
  val: string;
  color?: string;
}

export function FlowDiagram({
  steps,
  title,
  variant = "paper",
}: {
  steps: FlowStep[];
  title?: string;
  variant?: "paper" | "paper-dark";
}) {
  const labelBg = variant === "paper-dark" ? "bg-paper-dark" : "bg-paper";
  return (
    <div className="bg-white border border-[#E2DDD2] p-6 lg:p-10 relative">
      {title && (
        <div className={`absolute -top-3 left-6 px-3 ${labelBg}`}>
          <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#1F4B7A]">
            {title}
          </span>
        </div>
      )}
      <div
        className="grid grid-cols-1 gap-4 lg:gap-2"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {steps.map((s, i) => (
          <div key={s.code + i} className="relative">
            <div className="border border-[#E2DDD2] p-5 bg-paper">
              <div
                className="font-mono-tech text-[10px] tracking-[0.15em] mb-2"
                style={{ color: s.color || "#1F4B7A" }}
              >
                {s.code}
              </div>
              <div className="text-[13px] text-[#8A93A0] mb-1 leading-snug min-h-[2.25rem]">{s.label}</div>
              <div className="font-mono-tech text-[15px] text-[#0B1B2B] font-semibold">
                {s.val}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`hidden lg:flex absolute top-1/2 -right-1 -translate-y-1/2 z-10 w-3 h-3 items-center justify-center ${labelBg}`}
              >
                <span className="font-mono-tech text-[12px] text-[#C4501E] font-bold">→</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// CTABand — final call-to-action standard section
// ============================================================
export function CTABand({
  doc = "ЭХЛЭЛ",
  title,
  italicWord,
  italicColor = "#C4501E",
  subtitle,
  primary = { href: "/pilot", label: "Пилот хүсэх" },
  secondary,
  link,
  quickLinks,
  quickLinksLabel = "Шууд сонгох",
}: {
  doc?: string;
  title: ReactNode;
  italicWord?: string;
  italicColor?: string;
  subtitle?: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  link?: { href: string; label: string };
  quickLinks?: Array<{ href: string; label: string; code?: string }>;
  quickLinksLabel?: string;
}) {
  return (
    <section className="bg-paper py-20 lg:py-28 relative overflow-hidden border-t border-[#E2DDD2]">
      <div className="absolute inset-0 bg-blueprint opacity-50 pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-hatch opacity-50 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <SectionMark>{doc}</SectionMark>
          <h2 className="font-display text-5xl lg:text-7xl text-[#0B1B2B] leading-[0.98] mt-4 mb-8">
            {title}
            {italicWord && (
              <>
                {" "}
                <span className="italic" style={{ color: italicColor }}>
                  {italicWord}
                </span>
              </>
            )}
          </h2>
          {subtitle && (
            <p className="text-[18px] text-[#2A3949] leading-relaxed mb-10 max-w-2xl">
              {subtitle}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <Link href={primary.href} className="btn-accent text-[14px]">
              {primary.label}
              <span className="font-mono-tech text-[11px] opacity-70">→</span>
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn-ghost text-[14px]">
                {secondary.label}
              </Link>
            )}
            {link && (
              <Link href={link.href} className="link-underline text-[14px] ml-2">
                ↗ {link.label}
              </Link>
            )}
          </div>
          {quickLinks && quickLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
                {quickLinksLabel}
              </span>
              {quickLinks.map((item) => (
                <Link
                  key={`${item.href}-${item.code || item.label}`}
                  href={item.href}
                  className="inline-flex items-center gap-2 border-b border-[#0B1B2B]/20 pb-1 text-[13px] text-[#0B1B2B] hover:text-[#C4501E] hover:border-[#C4501E]/40 transition"
                >
                  {item.code && (
                    <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#8A93A0]">
                      {item.code}
                    </span>
                  )}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
