import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listEnquiries, STATUS_LABELS } from "@/lib/enquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const cell = (v: string) => {
  // Quote for CSV and neutralise spreadsheet formulas (=, +, -, @).
  const s = /^[=+\-@]/.test(v) ? `'${v}` : v;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.redirect(new URL("/admin", req.url));
  const rows = await listEnquiries({ limit: 10000 });
  const header = ["Date", "Name", "Phone", "Area", "Service", "Property", "Message", "Status"];
  const lines = rows.map((e) =>
    [
      new Date(e.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      // Drop a leading "+" from phone numbers so Excel shows "91 91234 56789" instead of treating it as a formula.
      e.name, e.phone.replace(/^\+/, ""), e.area, e.service, e.property, e.message, STATUS_LABELS[e.status],
    ].map(cell).join(","),
  );
  const csv = "﻿" + [header.join(","), ...lines].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="enquiries-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
