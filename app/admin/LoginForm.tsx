"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <div className="adm-login">
      <form action={action} className="adm-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.svg" alt="" width={52} height={52} />
        <h1>Admin Login</h1>
        <p>Sawariya Home Decor – Enquiries</p>
        <label>
          Password
          <input type="password" name="password" required autoFocus autoComplete="current-password" />
        </label>
        {state?.error && <p className="adm-error" role="alert">{state.error}</p>}
        <button className="btn btn--gold btn--block" disabled={pending}>{pending ? "Checking…" : "Log in"}</button>
      </form>
    </div>
  );
}
