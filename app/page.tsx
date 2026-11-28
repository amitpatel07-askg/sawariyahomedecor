import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import Projects from "@/components/Projects";
import RevealObserver from "@/components/RevealObserver";
import { ClockIcon, MailIcon, PencilIcon, PhoneIcon, PinIcon, ShieldIcon } from "@/components/icons";
import { SERVICES, SITE, directionsHref, img, mapEmbedSrc, telHref, waHref } from "@/lib/site";

const STEPS = [
  ["Site Visit", "We visit your home, take measurements and understand your needs and budget."],
  ["Design & Quote", "You get a design layout and a detailed, item-wise quotation."],
  ["Material Selection", "Choose laminates, colours, panels and fittings from our samples."],
  ["Execution", "Our own team fabricates and installs, with regular updates."],
  ["Handover", "Final cleaning, quality check and handover of your finished home."],
];

const MATERIALS = [
  "Gypsum Board", "POP", "PVC Ceiling", "BWR / BWP Plywood", "HDHMR", "Laminates", "Acrylic", "PU Finish",
  "Veneer", "Fluted Panels", "Charcoal Panels", "WPC", "Soft-close Hardware", "Profile & Cove LED", "Wallpaper", "Glass & Mirror",
];

const FAQS = [
  ["Is the site visit really free?", "Yes. We visit, measure and discuss your requirement at no cost and with no obligation to book."],
  ["How is false ceiling priced?", "False ceiling is priced per square foot. The rate depends on the material (gypsum, POP or PVC), the design, and how many lights and cove profiles you want. We give you an exact quote after measuring."],
  ["How long does a project take?", "A single false ceiling or TV unit usually takes a few days. A full home interior depends on its size and scope. We share the timeline with your quotation."],
  ["Do you do only a part of the work?", "Yes. You can book a single item such as a TV unit, one room's ceiling or a wardrobe, or the complete home."],
  ["Do you give a warranty?", "Yes. The hardware and materials we use come with their manufacturer warranty, and we support you after handover."],
];

const waGeneral = waHref("Hello Sawariya Home Decor, I would like to know more about your interior services.");

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    image: `${SITE.url}/images/hero-living.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hatwas",
      addressLocality: SITE.city,
      addressRegion: SITE.state,
      postalCode: SITE.postalCode,
      addressCountry: "IN",
    },
    areaServed: [SITE.city, `${SITE.district} district`, SITE.state],
  };

  return (
    <>
      <Header />
      <main>
        <HeroSlider />

        <section className="strip">
          <div className="container strip__grid">
            {[
              [PinIcon, "Free Site Visit", "Measurement at your home"],
              [PencilIcon, "Design Before Work", "See the layout before we start"],
              [ShieldIcon, "Quality Material", "Branded boards, hardware & fittings"],
              [ClockIcon, "On-Time Handover", "Clear timeline, no surprises"],
            ].map(([Icon, title, sub]) => {
              const I = Icon as typeof PinIcon;
              return (
                <div className="strip__item" key={title as string}>
                  <I />
                  <div><strong>{title as string}</strong><span>{sub as string}</span></div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="head">
              <p className="kicker">What We Do</p>
              <h2>Our Services</h2>
              <p>From a single TV unit to a full home makeover, we handle design, material, carpentry, electrical fittings and finishing.</p>
            </div>
            <div className="services">
              {SERVICES.map((s) => (
                <article className="service reveal" key={s.name}>
                  <div className="service__img">
                    <Image src={img(s.img)} alt={s.name} fill sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                  </div>
                  <div className="service__body">
                    <h3>{s.name}</h3>
                    <p>{s.text}</p>
                    <a className="service__link" href={waHref(`Hello, I want a quotation for ${s.name}.`)} target="_blank" rel="noopener noreferrer">
                      Get a Quote &rarr;
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cream" id="about">
          <div className="container about">
            <div className="about__media">
              <div className="about__main"><Image src={img("about.jpg")} alt="Our team installing a false ceiling on site" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
              <div className="about__small"><Image src={img("tv-1.jpg")} alt="Finished TV unit with wooden wall panelling" fill sizes="25vw" /></div>
            </div>
            <div className="about__text">
              <p className="kicker">About Sawariya Home Decor</p>
              <h2>We build interiors that last</h2>
              <p>Sawariya Home Decor is a home interior company that does all the work in-house. Our own carpenters, ceiling fitters, electricians and painters work on every project, so you deal with one team and get one quotation.</p>
              <p>We guide you through choosing materials, laminates and colours, and we tell you the price before we begin. We use good boards, branded hinges and channels, and LED fittings so your interiors look good for years.</p>
              <ul className="ticks">
                <li>Gypsum &amp; POP false ceiling with cove / profile lighting</li>
                <li>Custom TV units, wardrobes &amp; modular kitchens</li>
                <li>PVC, WPC, fluted &amp; charcoal wall panels, wallpapers</li>
                <li>Curtains, blinds &amp; complete home furnishing</li>
              </ul>
              <a href="#contact" className="btn btn--dark">Talk to Us</a>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <div className="head">
              <p className="kicker">Portfolio</p>
              <h2>Recent Projects</h2>
              <p>Click a photo to see it full size.</p>
            </div>
            <Projects />
          </div>
        </section>

        <section className="section section--dark" id="process">
          <div className="container">
            <div className="head head--light">
              <p className="kicker kicker--light">How We Work</p>
              <h2>Simple 5-Step Process</h2>
            </div>
            <ol className="steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--tight">
          <div className="container">
            <div className="head">
              <p className="kicker">Materials We Work With</p>
              <h2>Built with the right material</h2>
            </div>
            <div className="chips">{MATERIALS.map((m) => <span key={m}>{m}</span>)}</div>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container faq-wrap">
            <div className="head head--left">
              <p className="kicker">FAQ</p>
              <h2>Common Questions</h2>
              <p>Have another question? Call us or send a WhatsApp message.</p>
              <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="btn btn--dark">Ask on WhatsApp</a>
            </div>
            <div className="faq">
              {FAQS.map(([q, a], i) => (
                <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta__inner">
            <div>
              <h2>Planning your home interior?</h2>
              <p>Get a free site visit and quotation. No obligation.</p>
            </div>
            <div className="cta__actions">
              <a className="btn btn--gold" href={telHref()}>Call {SITE.phone}</a>
              <a className="btn btn--outline" href={waGeneral} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container contact">
            <div className="contact__info">
              <p className="kicker">Contact</p>
              <h2>Book a free site visit</h2>
              <p>Fill in the form and our team will call you back to fix a convenient time. You can also call, WhatsApp or visit us in {SITE.city}. We serve homes across {SITE.city} and nearby areas.</p>
              <ul className="info">
                <li><PinIcon /><div><strong>Address</strong><span>{SITE.address}</span><a className="info__dir" href={directionsHref()} target="_blank" rel="noopener noreferrer">Get Directions &rarr;</a></div></li>
                <li><PhoneIcon /><div><strong>Phone</strong><a href={telHref()}>{SITE.phone}</a></div></li>
                <li><MailIcon /><div><strong>Email</strong><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
                <li><ClockIcon /><div><strong>Working Hours</strong><span>{SITE.hours}</span></div></li>
              </ul>
              <div className="map">
                <iframe src={mapEmbedSrc()} loading="lazy" title={`${SITE.name} location – ${SITE.city}`} referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
