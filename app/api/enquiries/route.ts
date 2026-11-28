import { NextResponse, type NextRequest } from "next/server";
import { createEnquiry, validateEnquiry } from "@/lib/enquiries";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const result = validateEnquiry(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  try {
    const { id } = await createEnquiry(result.data, req.headers.get("user-agent") ?? undefined);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save enquiry:", err);
    return NextResponse.json(
      { error: "Sorry, we couldn't save your enquiry right now. Please call or WhatsApp us." },
      { status: 500 },
    );
  }
}
