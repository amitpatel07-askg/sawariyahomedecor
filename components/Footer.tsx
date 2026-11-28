import { SERVICES, SITE, telHref, waHref } from "@/lib/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  const waGeneral = waHref("Hello Sawariya Home Decor, I would like to know more about your interior services.");
  return (
    <>
      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <a href="#home" className="brand brand--light">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" width={40} height={40} />
              <span className="brand__name">SAWARIYA<small>Home Decor &amp; Interiors</small></span>
            </a>
            <p className="footer__about">False ceiling, TV units, modular kitchens, wardrobes, wall panelling and complete home interiors.</p>
            <div className="social">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href={waGeneral} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="footer__list">
              {SERVICES.slice(0, 6).map((s) => <li key={s.name}><a href="#services">{s.name}</a></li>)}
            </ul>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="footer__list">
              <li><a href="#about">About Us</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#process">How We Work</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="footer__list">
              <li>{SITE.address}</li>
              <li><a href={telHref()}>{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="container">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
        </div>
      </footer>

      <div className="floating">
        <a className="floating__call" href={telHref()} aria-label="Call us"><PhoneIcon /></a>
        <a className="floating__wa" href={waGeneral} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
      </div>
    </>
  );
}
