"use client";

import { useTransition } from "react";
import { deleteEnquiryAction, updateStatusAction } from "./actions";

type Opt = { value: string; label: string };

export function StatusSelect({ id, status, options }: { id: string; status: string; options: Opt[] }) {
  const [pending, start] = useTransition();
  return (
    <select
      className={`adm-status adm-status--${status}`}
      defaultValue={status}
      disabled={pending}
      aria-label="Status"
      onChange={(e) => {
        const v = e.target.value;
        start(() => updateStatusAction(id, v));
      }}
    >
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

export function DeleteButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      className="adm-del"
      disabled={pending}
      onClick={() => {
        if (confirm(`Delete enquiry from ${name}? This cannot be undone.`)) start(() => deleteEnquiryAction(id));
      }}
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
