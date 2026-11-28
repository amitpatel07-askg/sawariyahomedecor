"use client";

import { useEffect, useState } from "react";
import { SITE, telHref } from "@/lib/site";
import { MailIcon, PhoneIcon } from "./icons";

const LINKS = [
  ["home", "Home"],
  ["services", "Services"],
  ["projects", "Projects"],
  ["about", "About"],
  ["process", "How We Work"],
  ["contact", "Contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__left">
            <a href={telHref()}><PhoneIcon />{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="hide-sm"><MailIcon />{SITE.email}</a>
          </div>
          <div className="topbar__right hide-sm">{SITE.hours}</div>
        </div>
      </div>

      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="container header__inner">
          <a href="#home" className="brand" aria-label={SITE.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={44} height={44} />
            <span className="brand__name">SAWARIYA<small>Home Decor &amp; Interiors</small></span>
          </a>
          <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
            {LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "active" : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn btn--gold header__cta">Free Site Visit</a>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
