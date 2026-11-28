import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { countByStatus, listEnquiries, STATUS_LABELS, STATUSES, type EnquiryStatus } from "@/lib/enquiries";
import { logoutAction } from "./actions";
import { DeleteButton, StatusSelect } from "./EnquiryControls";
import LoginForm from "./LoginForm";
import "./admin.css";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const digits = (p: string) => {
  const d = p.replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
};

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  if (!(await isAdmin())) return <LoginForm />;

  const sp = await searchParams;
  const status = STATUSES.includes(sp.status as EnquiryStatus) ? (sp.status as EnquiryStatus) : undefined;
  const q = (sp.q ?? "").trim().slice(0, 80);

  let error: string | null = null;
  let enquiries: Awaited<ReturnType<typeof listEnquiries>> = [];
  let counts: Awaited<ReturnType<typeof countByStatus>> | null = null;
  try {
    [enquiries, counts] = await Promise.all([listEnquiries({ status, q: q || undefined }), countByStatus()]);
  } catch (e) {
    console.error(e);
    error = e instanceof Error ? e.message : "Could not load enquiries.";
  }

  const options = STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] }));
  const tab = (s?: EnquiryStatus) => {
    const p = new URLSearchParams();
    if (s) p.set("status", s);
    if (q) p.set("q", q);
    const qs = p.toString();
    return `/admin${qs ? `?${qs}` : ""}`;
  };

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-wrap adm-top__inner">
          <Link href="/admin" className="adm-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={34} height={34} />
            <span>Sawariya Admin</span>
          </Link>
          <div className="adm-top__actions">
            <a href="/" target="_blank" className="adm-link">View website ↗</a>
            <form action={logoutAction}><button className="adm-link">Log out</button></form>
          </div>
        </div>
      </header>

      <main className="adm-wrap">
        <div className="adm-head">
          <h1>Enquiries</h1>
          <div className="adm-head__tools">
            <form className="adm-search" action="/admin">
              {status && <input type="hidden" name="status" value={status} />}
              <input type="search" name="q" defaultValue={q} placeholder="Search name, phone, area…" aria-label="Search" />
            </form>
            <a className="btn btn--dark" href="/admin/export">Download CSV</a>
          </div>
        </div>

        {counts && (
          <nav className="adm-tabs" aria-label="Filter by status">
            <Link href={tab()} className={!status ? "is-active" : undefined}>All <b>{counts.all}</b></Link>
            {STATUSES.map((s) => (
              <Link key={s} href={tab(s)} className={status === s ? "is-active" : undefined}>
                {STATUS_LABELS[s]} <b>{counts[s]}</b>
              </Link>
            ))}
          </nav>
        )}

        {error && (
          <div className="adm-alert">
            <strong>Database error:</strong> {error}
            <br />Check that MONGODB_URI is set correctly and that Atlas Network Access allows connections.
          </div>
        )}

        {!error && enquiries.length === 0 && (
          <div className="adm-empty">{q || status ? "No enquiries match this filter." : "No enquiries yet. They will appear here when someone fills the website form."}</div>
        )}

        {enquiries.length > 0 && (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Date</th><th>Customer</th><th>Requirement</th><th>Message</th><th>Status</th><th />
                </tr>
              </thead>
              <tbody>
                {enquiries.map((e) => (
                  <tr key={e.id}>
                    <td data-label="Date" className="adm-nowrap">{fmt.format(new Date(e.createdAt))}</td>
                    <td data-label="Customer">
                      <strong>{e.name}</strong>
                      <div className="adm-contact">
                        <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}>{e.phone}</a>
                        <a className="adm-wa" href={`https://wa.me/${digits(e.phone)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                      </div>
                      {e.area && <div className="adm-muted">{e.area}</div>}
                    </td>
                    <td data-label="Requirement">{e.service}<div className="adm-muted">{e.property}</div></td>
                    <td data-label="Message" className="adm-msg">{e.message || <span className="adm-muted">—</span>}</td>
                    <td data-label="Status"><StatusSelect id={e.id} status={e.status} options={options} /></td>
                    <td><DeleteButton id={e.id} name={e.name} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
