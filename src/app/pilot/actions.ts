"use server";

export interface PilotFormState {
  ok: boolean;
  message?: string;
  ref?: string;
}

export async function submitPilot(
  _prev: PilotFormState | null,
  formData: FormData
): Promise<PilotFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const org = String(formData.get("org") || "").trim();
  const role = String(formData.get("role") || "").trim();
  const interest = String(formData.get("interest") || "").trim();
  const note = String(formData.get("note") || "").trim();

  if (!name || name.length < 2) {
    return { ok: false, message: "Нэр шаардлагатай" };
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return { ok: false, message: "Имэйл хаяг буруу байна" };
  }
  if (!role) {
    return { ok: false, message: "Үүргээ сонгоно уу" };
  }

  // In production this would persist to DB / send email / forward to CRM.
  // For now we log on the server and return a synthesized reference id.
  const ref = `PILOT-${Date.now().toString(36).toUpperCase()}`;
  console.log("[pilot.submit]", { ref, name, email, org, role, interest, note });

  return {
    ok: true,
    ref,
    message: "Хүсэлт хүлээн авлаа. Бид 48 цагийн дотор холбогдоно.",
  };
}
