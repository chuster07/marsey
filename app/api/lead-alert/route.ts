import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, status: "Marsey Lead Alert Active" });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawPhone = String(
      body.phone || body.telefono || body.whatsapp || "",
    ).trim();
    const rawEmail = String(body.email || body.correo || "").trim();

    const hasValidPhone = rawPhone.replace(/\D/g, "").length >= 7;
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail);

    if (!hasValidPhone && !hasValidEmail) {
      return NextResponse.json({
        ok: true,
        skipped: true,
        reason: "Sin teléfono ni correo del cliente registrado.",
      });
    }

    const name = String(body.name || "Visitante Marsey").trim();
    const message = String(body.message || "Consulta de productos SEYTÚ").trim();
    const pageUrl = String(body.pageUrl || "https://marsey-one.vercel.app/");
    const country = req.headers.get("x-vercel-ip-country") || "CR";

    const resendKey = process.env.RESEND_API_KEY;
    const alertTo = process.env.ALERT_EMAIL_TO || "chuster2019@vitalessencecr.com";
    const alertFrom =
      process.env.ALERT_EMAIL_FROM || "Marsey Alertas <onboarding@resend.dev>";

    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: alertFrom,
          to: [alertTo],
          subject: `Nuevo lead Marsey: ${name} (${rawPhone || rawEmail})`,
          html: `
            <h2>Nuevo contacto en Marsey Costa Rica</h2>
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Teléfono:</strong> ${rawPhone || "No indicado"}</p>
            <p><strong>Correo:</strong> ${rawEmail || "No indicado"}</p>
            <p><strong>País:</strong> ${country}</p>
            <p><strong>Página:</strong> ${pageUrl}</p>
            <p><strong>Mensaje:</strong> ${message}</p>
          `,
        }),
      });
    }

    return NextResponse.json({
      ok: true,
      deliveredByEmail: Boolean(resendKey),
    });
  } catch (error) {
    console.error("Marsey lead-alert error:", error);
    return NextResponse.json(
      { ok: false, error: "Error procesando alerta" },
      { status: 500 },
    );
  }
}
