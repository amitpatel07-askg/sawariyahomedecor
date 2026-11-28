import "server-only";
import { ObjectId, type Collection } from "mongodb";
import { getDb } from "./mongodb";

export const STATUSES = ["new", "contacted", "site-visit", "converted", "closed"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export const STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  "site-visit": "Site Visit Booked",
  converted: "Converted",
  closed: "Closed",
};

export type EnquiryInput = {
  name: string;
  phone: string;
  area: string;
  service: string;
  property: string;
  message: string;
};

export type EnquiryDoc = EnquiryInput & {
  _id?: ObjectId;
  status: EnquiryStatus;
  createdAt: Date;
  updatedAt: Date;
  userAgent?: string;
};

export type Enquiry = EnquiryInput & { id: string; status: EnquiryStatus; createdAt: string };

let indexesReady: Promise<unknown> | null = null;

async function collection(): Promise<Collection<EnquiryDoc>> {
  const db = await getDb();
  const col = db.collection<EnquiryDoc>("enquiries");
  indexesReady ??= Promise.all([
    col.createIndex({ createdAt: -1 }),
    col.createIndex({ status: 1, createdAt: -1 }),
    col.createIndex({ phone: 1, createdAt: -1 }),
  ]).catch(() => (indexesReady = null));
  await indexesReady;
  return col;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

/** Validates raw form input. Returns the cleaned enquiry or an error message. */
export function validateEnquiry(raw: Record<string, unknown>): { ok: true; data: EnquiryInput } | { ok: false; error: string } {
  const data: EnquiryInput = {
    name: clean(raw.name, 80),
    phone: clean(raw.phone, 20),
    area: clean(raw.area, 120),
    service: clean(raw.service, 80),
    property: clean(raw.property, 60),
    message: typeof raw.message === "string" ? raw.message.trim().slice(0, 1500) : "",
  };
  if (data.name.length < 2) return { ok: false, error: "Please enter your name." };
  const digits = data.phone.replace(/\D/g, "");
  if (!/^[0-9+ -]+$/.test(data.phone) || digits.length < 10 || digits.length > 13)
    return { ok: false, error: "Please enter a valid mobile number." };
  return { ok: true, data };
}

/** Saves an enquiry. Ignores an exact repeat from the same phone within 2 minutes (double-click / refresh). */
export async function createEnquiry(data: EnquiryInput, userAgent?: string) {
  const col = await collection();
  const recent = await col.findOne({
    phone: data.phone,
    service: data.service,
    createdAt: { $gt: new Date(Date.now() - 2 * 60 * 1000) },
  });
  if (recent) return { id: String(recent._id), duplicate: true };
  const now = new Date();
  const res = await col.insertOne({ ...data, status: "new", createdAt: now, updatedAt: now, userAgent: userAgent?.slice(0, 300) });
  return { id: String(res.insertedId), duplicate: false };
}

const toEnquiry = (d: EnquiryDoc): Enquiry => ({
  id: String(d._id),
  name: d.name,
  phone: d.phone,
  area: d.area,
  service: d.service,
  property: d.property,
  message: d.message,
  status: d.status,
  createdAt: d.createdAt.toISOString(),
});

export async function listEnquiries(opts: { status?: EnquiryStatus; q?: string; limit?: number } = {}) {
  const col = await collection();
  const filter: Record<string, unknown> = {};
  if (opts.status) filter.status = opts.status;
  if (opts.q) {
    const rx = new RegExp(opts.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ name: rx }, { phone: rx }, { area: rx }, { service: rx }, { message: rx }];
  }
  const docs = await col.find(filter).sort({ createdAt: -1 }).limit(opts.limit ?? 500).toArray();
  return docs.map(toEnquiry);
}

export async function countByStatus() {
  const col = await collection();
  const rows = await col.aggregate<{ _id: EnquiryStatus; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray();
  const counts = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<EnquiryStatus, number>;
  for (const r of rows) if (r._id in counts) counts[r._id] = r.n;
  return { ...counts, all: rows.reduce((a, r) => a + r.n, 0) };
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus) {
  if (!ObjectId.isValid(id) || !STATUSES.includes(status)) return;
  const col = await collection();
  await col.updateOne({ _id: new ObjectId(id) }, { $set: { status, updatedAt: new Date() } });
}

export async function deleteEnquiry(id: string) {
  if (!ObjectId.isValid(id)) return;
  const col = await collection();
  await col.deleteOne({ _id: new ObjectId(id) });
}
