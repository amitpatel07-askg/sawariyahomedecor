/* =====================================================================
   SAWARIYA HOME DECOR – EDIT YOUR BUSINESS DETAILS HERE
   Change the values below and the whole website updates automatically.
   ===================================================================== */
const SITE = {
  whatsapp: "919999999999",            // TODO: WhatsApp number – country code + number, digits only (91 = India)
  phone: "+91 99999 99999",            // TODO: phone number shown on the site
  email: "info@sawariyahomedecor.in",  // TODO: confirm email
  address: "Shop No. __, Main Road, Your City, State – PIN", // TODO
  hours: "Mon – Sat: 10:00 AM – 7:00 PM",                    // TODO
  instagram: "https://instagram.com/", // TODO
  facebook: "https://facebook.com/",   // TODO
  // Google Maps → search your shop → Share → Embed a map → copy ONLY the link inside src="..."
  mapEmbed: "",                        // TODO (optional)

  // Services (photo files are in assets/images/)
  services: [
    { name: "False Ceiling", img: "ceiling-3.jpg", text: "Gypsum, POP and PVC ceilings with cove lighting, profile lights and modern designs." },
    { name: "TV Unit & TV Wall", img: "tv-1.jpg", text: "Custom TV cabinets and back panels with storage, display shelves and LED lighting." },
    { name: "Modular Kitchen", img: "kitchen-1.jpg", text: "L-shape, U-shape and parallel kitchens with soft-close hardware and tall units." },
    { name: "Wardrobes", img: "wardrobe-2.jpg", text: "Sliding and hinged wardrobes and walk-in closets in laminate, acrylic or PU finish." },
    { name: "Wall Panelling", img: "panel-2.jpg", text: "Fluted, PVC, WPC and charcoal panels, plus wallpaper for feature walls." },
    { name: "Bedroom Interiors", img: "bedroom-1.jpg", text: "Beds with storage, back panels, side tables and dressers, designed as one set." },
    { name: "Curtains & Blinds", img: "curtain-1.jpg", text: "Made-to-measure curtains, sheers, roller, zebra and Roman blinds, fitted on site." },
    { name: "Complete Home Interior", img: "living-2.jpg", text: "Full 1/2/3 BHK interiors handled end-to-end, from design to final handover." }
  ],

  // Portfolio. category must match one of the filter keys below.
  // Replace these with photos of YOUR completed work as soon as you have them.
  projects: [
    { img: "hero-living.jpg",  title: "TV Wall with Fluted Panels", cat: "tv" },
    { img: "hero-ceiling.jpg", title: "Living Room Ceiling with Cove Light", cat: "ceiling" },
    { img: "tv-1.jpg",         title: "TV Unit with Display Niches", cat: "tv" },
    { img: "kitchen-2.jpg",    title: "Modern Kitchen with Island", cat: "kitchen" },
    { img: "wardrobe-1.jpg",   title: "Walk-in Wardrobe", cat: "wardrobe" },
    { img: "ceiling-3.jpg",    title: "Coffered Gypsum Ceiling", cat: "ceiling" },
    { img: "bedroom-2.jpg",    title: "Master Bedroom", cat: "bedroom" },
    { img: "tv-3.jpg",         title: "Panelled Media Wall", cat: "tv" },
    { img: "kitchen-3.jpg",    title: "Wooden Finish Kitchen", cat: "kitchen" },
    { img: "living-1.jpg",     title: "Living Room Interior", cat: "living" },
    { img: "hero-bedroom.jpg", title: "Bedroom with Back Panel", cat: "bedroom" },
    { img: "ceiling-2.jpg",    title: "Curved Gypsum Ceiling", cat: "ceiling" },
    { img: "wardrobe-2.jpg",   title: "Wardrobe with Profile Lighting", cat: "wardrobe" },
    { img: "kitchen-1.jpg",    title: "Two-tone Modular Kitchen", cat: "kitchen" },
    { img: "curtain-2.jpg",    title: "Living Room Curtains", cat: "living" },
    { img: "living-3.jpg",     title: "Lounge Corner", cat: "living" },
    { img: "bedroom-1.jpg",    title: "Guest Bedroom", cat: "bedroom" },
    { img: "living-2.jpg",     title: "Living & Dining", cat: "living" }
  ],
  filters: {
    all: "All", ceiling: "False Ceiling", tv: "TV Units", kitchen: "Kitchens",
    wardrobe: "Wardrobes", bedroom: "Bedrooms", living: "Living Rooms"
  }
};

/* ============ No need to edit below this line ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const IMG = "assets/images/";
const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/* Contact details */
$$(".js-phone").forEach((el) => (el.textContent = SITE.phone));
$$(".js-email").forEach((el) => (el.textContent = SITE.email));
$$(".js-address").forEach((el) => (el.textContent = SITE.address));
$$(".js-hours").forEach((el) => (el.textContent = SITE.hours));
$$(".js-phone-link").forEach((a) => (a.href = "tel:" + SITE.phone.replace(/[^\d+]/g, "")));
$$(".js-email-link").forEach((a) => (a.href = "mailto:" + SITE.email));
$$(".js-instagram").forEach((a) => (a.href = SITE.instagram));
$$(".js-facebook").forEach((a) => (a.href = SITE.facebook));
$$(".js-wa").forEach((a) => {
  a.href = wa("Hello Sawariya Home Decor, I would like to know more about your interior services.");
  a.target = "_blank"; a.rel = "noopener";
});
if (SITE.mapEmbed) {
  $("#map").innerHTML = `<iframe src="${esc(SITE.mapEmbed)}" loading="lazy" title="Our location" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
}
$("#year").textContent = new Date().getFullYear();

/* Services */
$("#servicesGrid").innerHTML = SITE.services.map((s) => `
  <article class="service reveal">
    <div class="service__img"><img src="${IMG + esc(s.img)}" alt="${esc(s.name)}" loading="lazy"></div>
    <div class="service__body">
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.text)}</p>
      <a class="service__link" href="${wa(`Hello, I want a quotation for ${s.name}.`)}" target="_blank" rel="noopener">Get a Quote &rarr;</a>
    </div>
  </article>`).join("");
$("#serviceSelect").innerHTML = SITE.services.map((s) => `<option>${esc(s.name)}</option>`).join("") + "<option>Other</option>";
$("#footerServices").innerHTML = SITE.services.slice(0, 6).map((s) => `<li><a href="#services">${esc(s.name)}</a></li>`).join("");

/* Projects + filters */
const usedCats = new Set(SITE.projects.map((p) => p.cat));
$("#filters").innerHTML = Object.entries(SITE.filters)
  .filter(([k]) => k === "all" || usedCats.has(k))
  .map(([k, v], i) => `<button type="button" data-f="${k}" class="${i ? "" : "is-active"}">${esc(v)}</button>`).join("");
$("#projectsGrid").innerHTML = SITE.projects.map((p, i) => `
  <figure class="project reveal" data-cat="${esc(p.cat)}" data-i="${i}">
    <img src="${IMG + esc(p.img)}" alt="${esc(p.title)}" loading="lazy">
    <figcaption><small>${esc(SITE.filters[p.cat] || "")}</small>${esc(p.title)}</figcaption>
  </figure>`).join("");
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach((x) => x.classList.toggle("is-active", x === b));
  $$(".project").forEach((p) => p.classList.toggle("is-hidden", b.dataset.f !== "all" && p.dataset.cat !== b.dataset.f));
});

/* Lightbox */
const lb = $("#lightbox"); let lbList = [], lbPos = 0;
const showLb = () => {
  const p = SITE.projects[lbList[lbPos]];
  $("img", lb).src = IMG + p.img; $("img", lb).alt = p.title;
  $("figcaption", lb).textContent = p.title;
};
$("#projectsGrid").addEventListener("click", (e) => {
  const f = e.target.closest(".project"); if (!f) return;
  lbList = $$(".project:not(.is-hidden)").map((x) => +x.dataset.i);
  lbPos = lbList.indexOf(+f.dataset.i);
  showLb(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
});
const closeLb = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); };
const stepLb = (d) => { lbPos = (lbPos + d + lbList.length) % lbList.length; showLb(); };
$(".lightbox__close", lb).onclick = closeLb;
$(".lightbox__prev", lb).onclick = () => stepLb(-1);
$(".lightbox__next", lb).onclick = () => stepLb(1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

/* Hero slider */
const slides = $$(".hero__slide");
let cur = 0, timer;
$("#heroDots").innerHTML = slides.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}" class="${i ? "" : "is-active"}"></button>`).join("");
const dots = $$("#heroDots button");
const go = (n) => {
  slides[cur].classList.remove("is-active"); dots[cur].classList.remove("is-active");
  cur = (n + slides.length) % slides.length;
  slides[cur].classList.add("is-active"); dots[cur].classList.add("is-active");
};
const auto = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
dots.forEach((d, i) => d.addEventListener("click", () => { go(i); auto(); }));
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto();

/* Enquiry form → WhatsApp */
$("#enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = (f.get("name") || "").trim(), phone = (f.get("phone") || "").trim();
  const ok = name && /^[0-9+ ]{10,15}$/.test(phone);
  $("#formError").hidden = ok;
  if (!ok) return;
  const msg = [
    "Hello Sawariya Home Decor, I'd like a free site visit.", "",
    `Name: ${name}`, `Mobile: ${phone}`,
    f.get("area") && `Area: ${f.get("area")}`,
    `Service: ${f.get("service")}`, `Property: ${f.get("property")}`,
    f.get("message") && `Message: ${f.get("message")}`
  ].filter((x) => x !== null && x !== "").join("\n");
  window.open(wa(msg), "_blank", "noopener");
});

/* Header: shadow on scroll, mobile menu, active link */
const header = $("#header");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });
const burger = $("#burger"), nav = $("#nav");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

const sections = $$("section[id]");
const navLinks = $$(".nav a");
const secObs = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => secObs.observe(s));

/* Reveal on scroll */
const revObs = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("visible"); revObs.unobserve(en.target); }
}), { threshold: 0.1 });
$$(".reveal").forEach((el) => revObs.observe(el));
