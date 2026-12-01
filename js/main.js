/* ===== EDIT HERE: all site configuration ===== */
const CONFIG = {
  whatsapp: "919094563354",            // existing portfolio number, country code first
  email: "rickshithaanandakumar@gmail.com",
  formEndpoint: "",                    // optional: "https://formsubmit.co/ajax/YOUR_EMAIL" or a Formspree URL
  usdRate: 85,                         // INR per USD, for the optional USD display
  waMessage: "Hi Rickshitha! I visited your portfolio and would like to discuss a website development project."
};
const PRICING = [
  { name: "Starter Landing Page", inr: 1499, service: "Landing Page Creation", items: ["Single-page website", "Responsive design", "Hero section", "About / services section", "Contact section", "Basic animations"] },
  { name: "Business Website", inr: 3999, featured: true, service: "Website Development", items: ["Up to 4–5 pages", "Responsive layout", "Business information", "Services section", "Contact integration", "Basic SEO structure"] },
  { name: "Website Redesign", inr: 1999, service: "Website Redesign", items: ["Existing website review", "Modern visual improvements", "Responsive adjustments", "UI improvements", "Basic frontend fixes"] }
];
const CATS = ["All", "Business Websites", "Web Applications", "AI & Machine Learning", "UI/UX Design"];
const PROJECTS = [
  { t: "Smart Academy System", c: "Web Applications", d: "A web-based academy management platform to simplify student records, attendance tracking, fee management and staff-related operations.", k: ["HTML","CSS","Bootstrap","JavaScript","Cloudflare Workers","Cloudflare D1"],img: "Images/Academy.png", live: "https://rickshitha2006.github.io/tution-management-upgrade/", src: "https://github.com/Rickshitha2006/tution-management-upgrade" },
  { t: "Makeup Artist Business Website", c: "Business Websites", d: "A modern business website showcasing makeup services, portfolio, bookings and social presence.", k: ["HTML","CSS","JavaScript"],img: "Images/Makeup.png", live: "https://rickshitha2006.github.io/Bussiness-Makeup/", src: "https://github.com/Rickshitha2006/Bussiness-Makeup" },
  { t: "EduBloom – Course Management", c: "Web Applications", d: "A full-stack course management app with student and administrator dashboards.", k: ["React","Node.js","Express.js","MongoDB","Socket.IO"],img: "Images/Edubloom.png", live: "https://course-management-system-edubloom.vercel.app/", src: "https://github.com/Rickshitha-coder/course-management-system-edubloom" },
  { t: "CodeCraft Education", c: "Web Applications", d: "A beginner-friendly web learning platform with interactive topic sections and a clean UI.", k: ["HTML","CSS","AngularJS"],img: "Images/Codecraft.png", live: "https://rickshitha2006.github.io/Front-end-basic/", src: "https://github.com/Rickshitha2006/Front-end-basic" },
  { t: "Vocabulary Explorer", c: "Web Applications", d: "A vocabulary learning tool to explore, memorize and practise new words.", k: ["HTML","CSS","JavaScript"], img: "Images/Vocabulary.png", live: "https://rickshitha2006.github.io/vocabulary-explorer/", src: "https://github.com/Rickshitha2006/vocabulary-explorer" },
   { t: "SkyPort Airport Management System", c: "Web Applications", d: "A student-built flight booking simulation with booking, flight status, terminal information and passenger and admin sections.", k: ["HTML","CSS","JavaScript"],img: "Images/Airport.png", live: "https://rickshitha2006.github.io/Airport-Management-system/", src: "https://github.com/Rickshitha2006/Airport-Management-system" },
  { t: "Age Calculator", c: "Web Applications", d: "A lightweight tool that calculates exact age in years, months and days.", k: ["HTML5","CSS3","JavaScript"], img: "Images/Age.png", live: "https://rickshitha2006.github.io/Age-calculator/", src: "https://github.com/Rickshitha2006/Age-calculator" },
  { t: "Bloomé Florist", c: "UI/UX Design", d: "A premium florist e-commerce UI/UX concept designed for an elegant gifting experience.", k: ["Figma","UI/UX","E-commerce"], img: "Images/Florist.png", live: "https://www.figma.com/proto/z8Q0dZvM7OzZJ0gNU8eD2z/Florist?node-id=0-1&t=JO6dt6yLXbqvTxC7-1", liveLabel: "View Prototype" }
];
const TESTIMONIALS = []; // add real reviews later: { quote: "...", name: "...", role: "..." }
const FAQ = [
  ["What types of websites do you develop?", "Business websites, portfolios, service-based websites, landing pages and small web applications."],
  ["Do you create mobile-friendly websites?", "Yes. Every site is built mobile-first and checked on common phone, tablet and desktop sizes."],
  ["How long does a website take to complete?", "A landing page can take a few days to a week; multi-page sites take longer. The timeline depends on your requirements and how quickly content and feedback arrive."],
  ["Can you redesign my existing website?", "Yes. I review your current site, then improve its design, responsiveness and frontend issues."],
  ["Do you provide website maintenance?", "Small post-launch fixes can be discussed per project. Ongoing maintenance is not included by default and would be agreed separately."],
  ["Can I request custom features?", "Yes, within what a static or frontend-focused site can do. Tell me what you need and I'll confirm feasibility and cost."],
  ["Do you work with international clients?", "Yes. I work remotely and can communicate by email or WhatsApp. USD pricing is available on request."],
  ["How can I start a project?", "Fill in the enquiry form below or message me on WhatsApp. I'll reply with questions and an estimate."],
  ["Are domain and hosting included?", "No. Domain, hosting and any third-party services are separate costs. I can help you set them up."],
  ["How are payments handled?", "Payment terms are agreed before work starts, typically an advance and a final payment on delivery. Details depend on the project."]
];
/* ===== end configuration ===== */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let cur = "INR";
const fmt = n => cur === "INR" ? "₹" + n.toLocaleString("en-IN") : "$" + Math.round(n / CONFIG.usdRate).toLocaleString("en-US");

function renderPricing() {
  $("#pricing-grid").innerHTML = PRICING.map(p => `<article class="card reveal in ${p.featured ? "feat" : ""}"><h3>${esc(p.name)}</h3>
    <div class="price"><small>Starting at</small>${fmt(p.inr)}</div>
    <ul class="pl">${p.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    <button class="btn btn-p pick" data-service="${esc(p.service)}" style="width:100%">Get Started</button>
    <p style="text-align:center;margin-top:.6rem"><a class="wa" data-wa="${esc(p.name)}" href="#">WhatsApp</a></p></article>`).join("");
  bindPicks(); bindWA();
}
function renderProjects(cat = "All") {
  $("#project-grid").innerHTML = PROJECTS.filter(p => cat === "All" || p.c === cat).map(p => `<article class="card proj">
    <div class="thumb">${p.img ? `<img src="${p.img}" loading="lazy" width="640" height="400" alt="${esc(p.t)} design preview">` : `<span>${esc(p.t)}</span>`}</div>
    <div class="pb"><span class="cat">${esc(p.c)}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
    <div class="chips">${p.k.map(k => `<span>${esc(k)}</span>`).join("")}</div>
    <div class="links">${p.live ? `<a class="btn btn-p sm" href="${p.live}" target="_blank" rel="noopener">${p.liveLabel || "Live Demo"}</a>` : ""}${p.src ? `<a class="btn btn-o sm" href="${p.src}" target="_blank" rel="noopener">Source Code</a>` : ""}</div></div></article>`).join("");
}
function renderTestimonials() {
  $("#testimonial-grid").innerHTML = TESTIMONIALS.length
    ? TESTIMONIALS.map(t => `<figure class="card"><blockquote>“${esc(t.quote)}”</blockquote><figcaption><b>${esc(t.name)}</b> · ${esc(t.role)}</figcaption></figure>`).join("")
    : `<div class="card t-empty" style="grid-column:1/-1"><p>Real client reviews will appear here after my first projects. Want to be the first?</p><p style="margin-top:1rem"><a class="btn btn-o sm" href="#contact">Start a Project</a></p></div>`;
}
$("#filters").innerHTML = CATS.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("");
$("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); renderProjects(b.dataset.c); });
$("#faq-list").innerHTML = FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
$$(".cur button").forEach(b => b.addEventListener("click", () => { cur = b.dataset.cur; $$(".cur button").forEach(x => x.classList.toggle("on", x === b)); renderPricing(); }));

function bindPicks() { $$(".pick").forEach(b => b.onclick = () => { $("#service").value = b.dataset.service; $("#contact").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#enquiry input[name=name]").focus({ preventScroll: true }), 600); }); }
function bindWA() { $$("[data-wa]").forEach(a => { const t = a.dataset.wa; a.href = waLink(/^Hi/.test(t) ? t : (t === "a website development project" ? CONFIG.waMessage : `Hi Rickshitha! I visited your portfolio and would like to discuss ${t}.`)); a.target = "_blank"; a.rel = "noopener"; }); }

renderPricing(); renderProjects(); renderTestimonials(); bindPicks(); bindWA();

/* Theme */
const root = document.documentElement;
try { const s = localStorage.getItem("theme"); if (s) root.dataset.theme = s; } catch (e) {}
$("#theme").onclick = () => { const d = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = d; try { localStorage.setItem("theme", d); } catch (e) {} };

/* Mobile menu */
const menu = $("#menu"), burger = $("#burger");
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

/* Scroll progress, back-to-top, loader */
addEventListener("scroll", () => {
  const h = document.documentElement; $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  $("#top").classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
$("#top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener("load", () => setTimeout(() => $("#loader").classList.add("hide"), 350));

/* Reveal + active nav */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));
const links = $$("#menu a");
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => so.observe(s));

/* Enquiry form */
const form = $("#enquiry"), msg = $("#form-msg");
function data() { return Object.fromEntries(new FormData(form).entries()); }
function body(d) {
  return [`Name: ${d.name}`, `Email: ${d.email}`, `Business: ${d.business || "-"}`, `Country: ${d.country}`, `Service: ${d.service}`, `Website type: ${d.type || "-"}`,
    `Budget: ${d.budget}`, `Timeline: ${d.timeline || "-"}`, `Existing site: ${d.url || "-"}`, ``, `Project description:`, d.description, ``, `Additional requirements:`, d.extra || "-"].join("\n");
}
function validate() {
  let ok = true;
  $$("[required]", form).forEach(f => { const bad = !f.value.trim() || (f.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value)) || (f.minLength > 0 && f.value.trim().length < f.minLength); f.classList.toggle("bad", bad); if (bad) ok = false; });
  const u = form.url; if (u.value && !u.checkValidity()) { u.classList.add("bad"); ok = false; } else u.classList.remove("bad");
  return ok;
}
function say(t, cls) { msg.textContent = t; msg.className = cls; }
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!validate()) return say("Please fix the highlighted fields (description needs at least 20 characters).", "err");
  const d = data(); if (d._honey) return;
  const subject = `Project enquiry: ${d.service} – ${d.name}`;
  const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body(d))}`;
  if (CONFIG.formEndpoint) {
    say("Sending…", "");
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...d, _subject: subject }) });
      if (!r.ok) throw new Error(r.status);
      form.reset(); say("Thank you! Your enquiry was sent. I'll reply by email soon.", "ok");
    } catch (err) {
      say("Couldn't send the form. Please use the email or WhatsApp button instead.", "err"); location.href = mailto;
    }
  } else {
    say("Your email app should open with a ready draft. Press send there to complete your enquiry. You can also use WhatsApp.", "ok"); location.href = mailto;
  }
});
$("#wa-form").onclick = () => { if (!validate()) return say("Please complete the required fields first.", "err"); window.open(waLink("Hi Rickshitha! New project enquiry:\n\n" + body(data())), "_blank", "noopener"); say("WhatsApp opened with your enquiry. Press send there to finish.", "ok"); };
