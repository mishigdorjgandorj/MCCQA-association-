"use client";

import { useActionState } from "react";
import { submitPilot, type PilotFormState } from "./actions";
import { CodeBadge } from "@/components/arch";

const initial: PilotFormState = { ok: false };

export default function PilotForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [state, formAction, pending] = useActionState(submitPilot, initial);

  if (state.ok) {
    return (
      <div className="bg-white border border-[#2D7A5F] p-8 lg:p-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#2D7A5F] animate-pulse" />
          <CodeBadge color="#2D7A5F">RECEIVED · {state.ref}</CodeBadge>
        </div>
        <h3 className="font-display text-3xl text-[#0B1B2B] mb-4">
          Хүсэлт амжилттай хүлээн авлаа.
        </h3>
        <p className="text-[15px] text-[#2A3949] leading-relaxed mb-6">
          Бид таны хүсэлтийг хүлээн авч,{" "}
          <span className="font-semibold">48 цагийн дотор</span> танай имэйл рүү
          хариу илгээнэ. Reference: <code className="font-mono-tech text-[13px] text-[#1F4B7A]">{state.ref}</code>
        </p>
        <div className="dim-line">
          <span>STATUS · 200 OK · LOGGED</span>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="bg-white border border-[#E2DDD2] p-8 lg:p-10 relative">
      <div className="absolute -top-3 left-6 px-3 bg-paper">
        <CodeBadge>FORM · PILOT-001</CodeBadge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Нэр" code="01" name="name" required />
        <Field label="Имэйл" code="02" name="email" type="email" required />
        <Field label="Байгууллага" code="03" name="org" />
        <Select label="Үүрэг" code="04" name="role" required options={[
          { v: "", l: "— Сонгох —" },
          { v: "engineer", l: "Хувь инженер" },
          { v: "team-lead", l: "Багийн ахлагч / PM" },
          { v: "org", l: "Байгууллага · удирдлага" },
          { v: "academic", l: "Их сургууль · судлаач" },
          { v: "other", l: "Бусад" },
        ]} />
      </div>

      <div className="mt-5">
        <Select
          label="Турших хүрээ"
          code="05"
          name="interest"
          defaultValue={defaultInterest}
          options={[
            { v: "", l: "— Сонгох —" },
            { v: "L01", l: "L01 · Нэр томьёо / Ангилал / Стандартын сан" },
            { v: "L02", l: "L02 · Техникийн баримтжуулалтын давхарга" },
            { v: "L03", l: "L03 · Гүйцэтгэлийн платформ" },
            { v: "all", l: "Бүх давхарга" },
          ]}
        />
        <p className="mt-2 text-[13px] text-[#5B6878] leading-relaxed">
          Нэг системийн demo эсвэл бүх давхаргын pilot access-аас сонгож болно.
        </p>
      </div>

      <div className="mt-5">
        <label className="block">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
              06 · Нэмэлт мэдээлэл
            </span>
          </div>
          <textarea
            name="note"
            rows={4}
            className="w-full border border-[#C9C2B2] bg-paper px-4 py-3 text-[14px] text-[#0B1B2B] focus:outline-none focus:border-[#0B1B2B] focus:bg-white transition resize-y"
            placeholder="Тайлбар, кейс, тусгай хүсэлт..."
          />
        </label>
      </div>

      {state.message && !state.ok && (
        <div className="mt-5 border border-[#C4501E] bg-[#FBE9DF] px-4 py-3">
          <CodeBadge color="#C4501E">ERR · 400</CodeBadge>
          <p className="text-[13px] text-[#0B1B2B] mt-1">{state.message}</p>
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-[#E2DDD2] flex items-center justify-between flex-wrap gap-4">
        <span className="font-mono-tech text-[10px] text-[#8A93A0] tracking-wider">
          ENC · TLS 1.3 · NO TRACKING
        </span>
        <button
          type="submit"
          disabled={pending}
          className="btn-accent disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? "Илгээж байна..." : "Хүсэлт илгээх"}
          <span className="font-mono-tech text-[11px] opacity-70">→</span>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  code,
  name,
  type = "text",
  required,
}: {
  label: string;
  code: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
          {code} · {label}
          {required && <span className="text-[#C4501E] ml-1">*</span>}
        </span>
      </div>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full border border-[#C9C2B2] bg-paper px-4 py-2.5 text-[14px] text-[#0B1B2B] focus:outline-none focus:border-[#0B1B2B] focus:bg-white transition"
      />
    </label>
  );
}

function Select({
  label,
  code,
  name,
  options,
  required,
  defaultValue,
}: {
  label: string;
  code: string;
  name: string;
  options: { v: string; l: string }[];
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#8A93A0]">
          {code} · {label}
          {required && <span className="text-[#C4501E] ml-1">*</span>}
        </span>
      </div>
      <select
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        className="w-full border border-[#C9C2B2] bg-paper px-4 py-2.5 text-[14px] text-[#0B1B2B] focus:outline-none focus:border-[#0B1B2B] focus:bg-white transition"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </label>
  );
}
