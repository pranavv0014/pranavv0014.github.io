const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- content (from the resume) ---------- */
const skills = [
  { icon:"bx-shield-quarter", title:"Cybersecurity", sub:"Security testing fundamentals", items:["Web Application Security","SQL Injection (lab practice)","Network Scanning","Security Reporting"] },
  { icon:"bx-network-chart", title:"Networking", sub:"Protocols and traffic analysis", items:["TCP/IP","DNS","HTTP","ICMP","Network Traffic Analysis"] },
  { icon:"bx-code-alt", title:"Programming", sub:"Core languages and concepts", items:["Python","Object-Oriented Programming","SQL"] },
  { icon:"bx-terminal", title:"Operating Systems and Tools", sub:"Linux and security tooling", items:["Linux","Nmap","Wireshark","Burp Suite"] },
  { icon:"bx-library", title:"Python Libraries", sub:"Scraping and HTTP", items:["BeautifulSoup","Requests"] },
  { icon:"bx-cog", title:"Technologies", sub:"Data handling and reliability", items:["JSON","Data Validation","Exception Handling"] }
];

const projects = [
  { icon:"bx-file-find", c:["#0d9488","#0e7490"], badge:"Sanitized case study", cat:"Vulnerability Assessment", title:"Web Application Vulnerability Assessment",
    text:"Automated Burp Scanner assessment of a third-party application in a controlled environment. Documented scanner observations, severity and confidence, remediation recommendations, and validation limitations. Findings have not been manually confirmed.",
    tech:["Burp Scanner","VAPT","Reporting","Remediation"], url:"https://github.com/pranavv0014/Web-Application-Vulnerability-Assessment", id:"proj-assessment" },
  { icon:"bx-bug", c:["#ff7a59","#d6336c"], badge:"Learning in progress", cat:"Web Application Security", title:"PortSwigger Web Security Academy — SQL Injection",
    text:"Practicing SQL injection in authorized PortSwigger Academy labs using Burp Suite Community Edition. I am completing the SQL injection module and documenting observations, security impact and prevention.",
    tech:["Burp Suite","SQL Injection","HTTP","PortSwigger"] },
  { icon:"bx-radar", c:["#14b8a6","#0e7490"], badge:"Security lab", cat:"Network Security", title:"Nmap Network Scanning Project",
    text:"Network scanning and enumeration in a controlled lab to identify open ports, services and potential security exposures. Analyzed SYN, service-version and OS detection results to understand network services, attack surfaces and security risks.",
    tech:["Nmap","TCP/IP","Enumeration","OS detection"] },
  { icon:"bx-pulse", c:["#4f8df5","#1d4ed8"], badge:"Network lab", cat:"Traffic Analysis", title:"Network Traffic Analysis Using Wireshark",
    text:"Captured and analyzed TCP, UDP, DNS, HTTP and ICMP traffic using Wireshark packet filters in a virtual lab. Identified IP addresses, ports and network activities to strengthen packet analysis, troubleshooting and cybersecurity monitoring skills.",
    tech:["Wireshark","TCP","UDP","DNS","ICMP"] },
  { icon:"bx-wallet", c:["#6d5dfc","#3b2fc9"], badge:"Python project", cat:"Command-line Application", title:"Personal Expense Tracker",
    text:"Command-line expense tracker with expense management, category-based search and spending summaries. Implemented JSON-based persistent storage with input validation and exception handling, using a modular structure that separates models, application logic and data storage.",
    tech:["Python","OOP","JSON"], url:"https://github.com/pranavv0014/personal-expense-tracker", id:"proj-expense" },
  { icon:"bx-support", c:["#0ea5e9","#1d4ed8"], badge:"Python project", cat:"IT Operations", title:"IT Help Desk Ticket Management System",
    text:"Python command-line ticket workflow with issue intake, priorities, searching, deletion and JSON persistence. New tickets start as open and unassigned; assignment and status changes are future enhancements.",
    tech:["Python","OOP","JSON","Ticket triage"], url:"https://github.com/pranavv0014/it-helpdesk-ticket-system", id:"proj-helpdesk" },
  { icon:"bx-data", c:["#f59e0b","#b45309"], badge:"Python project", cat:"Automation", title:"Web Scraping Using Python",
    text:"Python-based web scraping tool built with BeautifulSoup and Requests to extract and analyze website data. Automated data collection and storage to improve data accuracy and reduce manual effort.",
    tech:["Python","BeautifulSoup","Requests"] }
];

/* ---------- render ---------- */
$("#skill-grid").innerHTML = skills.map(s => `
  <article class="skill-card spot">
    <div class="skill-head"><i class='bx ${s.icon}'></i><div><h3>${s.title}</h3><small>${s.sub}</small></div></div>
    <div class="badges">${s.items.map((t, i) => `<span style="--i:${i}">${t}</span>`).join("")}</div>
  </article>`).join("");

$("#proj-wrapper").innerHTML = projects.map(p => `
  <div class="swiper-slide">
    <article class="proj" data-tilt="3">
      <div class="proj-visual" style="--c1:${p.c[0]};--c2:${p.c[1]}"><i class='bx ${p.icon}'></i></div>
      <div>
        <span class="proj-badge">${p.badge}</span>
        <span class="proj-cat">${p.cat}</span>
        <h3>${p.title}</h3>
        <p>${p.text}</p>
        <div class="tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        ${p.url ? `<a class="pill pill-cyan" id="${p.id}" href="${p.url}" target="_blank" rel="noopener">View on GitHub <i class='bx bxl-github'></i></a>` : ""}
      </div>
    </article>
  </div>`).join("");

/* ---------- hero name: letters drop in one by one ---------- */
const nameEl = $("#hero-name");
nameEl.innerHTML = [...nameEl.textContent].map((c, i) =>
  c === " " ? `<span class="ch" aria-hidden="true" style="--d:${i * 55}ms">&nbsp;</span>` : `<span class="ch" aria-hidden="true" style="--d:${i * 55}ms">${c}</span>`).join("");

/* ---------- project slider ---------- */
if (typeof Swiper !== "undefined") {
  new Swiper(".proj-swiper", {
    effect: "creative", grabCursor: true, speed: 750, keyboard: { enabled: true }, a11y: { enabled: true },
    creativeEffect: {
      prev: { translate: ["-30%", 0, -240], rotate: [0, 0, -4], opacity: 0 },
      next: { translate: ["105%", 0, 0], rotate: [0, 0, 3] }
    },
    navigation: { nextEl: ".proj-next", prevEl: ".proj-prev" },
    pagination: { el: ".proj-dots", clickable: true }
  });
} else {
  const w = $("#proj-wrapper"); w.style.display = "grid"; w.style.gap = "1.2rem";
}

/* ---------- typing effect ---------- */
const roles = ["an Aspiring Cybersecurity Analyst", "a Web Security Learner", "a Network Security Learner", "a Python Developer"];
if (calm || typeof Typed === "undefined") $("#typed-role").textContent = roles[0];
else new Typed("#typed-role", { strings: roles, loop: true, typeSpeed: 100, backSpeed: 80, backDelay: 2000 });

/* ---------- scroll reveal: different direction, scale and rotation per element ---------- */
if (!calm && typeof ScrollReveal !== "undefined") {
  const mk = o => ScrollReveal({ duration: 1500, easing: "cubic-bezier(.2,.8,.2,1)", reset: true, ...o });
  const top = mk({ origin: "top", distance: "60px" });
  const bottom = mk({ origin: "bottom", distance: "60px" });
  const left = mk({ origin: "left", distance: "110px" });
  const right = mk({ origin: "right", distance: "110px" });
  top.reveal(".hero-tag", { delay: 100 });
  top.reveal(".hero-role", { delay: 700 });
  bottom.reveal(".hero-bio", { delay: 850 });
  bottom.reveal(".hero-actions", { delay: 1000, scale: .85 });
  bottom.reveal(".hero .socials", { delay: 1150, interval: 120 });
  right.reveal(".hero-art", { delay: 400, scale: .8, rotate: { z: 6 } });
  top.reveal(".block-head", { distance: "40px" });
  left.reveal(".about-photo", { scale: .9, rotate: { z: -4 } });
  right.reveal(".about-copy > p", { interval: 180 });
  bottom.reveal(".stats div", { interval: 160, scale: .8 });
  bottom.reveal(".about-copy .hero-actions", { scale: .85 });
  bottom.reveal(".skill-card", { interval: 140, scale: .88, distance: "70px" });
  bottom.reveal(".proj-shell", { scale: .94, distance: "80px" });
  mk({ origin: "bottom", distance: "40px" }).reveal(".reveal-zoom", { scale: .88 });
  left.reveal(".reach", { rotate: { y: 12 } });
  right.reveal(".form > *", { interval: 110 });
  bottom.reveal(".foot > *", { interval: 120, distance: "30px" });
}

/* ---------- things that run when elements enter the viewport ---------- */
function countUp(el) {
  const end = +el.dataset.count, suffix = el.dataset.suffix || "";
  if (calm) { el.textContent = end + suffix; return; }
  const t0 = performance.now(), dur = 1400;
  const step = now => {
    const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e) + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.matches(".stats")) $$("[data-count]", en.target).forEach(countUp);
    io.unobserve(en.target);
  });
}, { threshold: .25 });
$$(".block-head, .skill-card, .stats").forEach(el => io.observe(el));

/* ---------- scroll progress, header, scroll spy, back to top ---------- */
const bar = $("#topbar"), toTop = $("#to-top"), prog = $("#progress");
const links = $$(".menu-link"), tabs = $$(".tab");
const sections = $$("main section[id]");
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  bar.classList.toggle("small", scrollY > 50);
  toTop.classList.toggle("show", scrollY > 560);
  let cur = sections[0].id;
  sections.forEach(s => { if (scrollY >= s.offsetTop - 140) cur = s.id; });
  links.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + cur));
  tabs.forEach(t => t.classList.toggle("on", t.dataset.tab === cur));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ---------- pointer effects (desktop only): glow, spotlight, tilt, magnetic buttons ---------- */
if (fine && !calm) {
  const glow = $("#glow"); let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; glow.classList.add("on"); }, { passive: true });
  document.addEventListener("pointerleave", () => glow.classList.remove("on"));
  (function loop() { gx += (tx - gx) * .12; gy += (ty - gy) * .12; glow.style.transform = `translate(${gx}px,${gy}px)`; requestAnimationFrame(loop); })();

  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".spot"); if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px"); card.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  $$("[data-tilt]").forEach(el => {
    const max = +el.dataset.tilt;
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * max * 2}deg) rotateX(${-y * max * 2}deg)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  $$("[data-magnet]").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; el.style.transition = "transform .4s cubic-bezier(.2,.9,.3,1.4), background .35s, color .35s, box-shadow .35s"; });
    el.addEventListener("pointerenter", () => { el.style.transition = "background .35s, color .35s, box-shadow .35s"; });
  });
}

/* ---------- theme ---------- */
const themeBtn = $("#theme-btn");
function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.firstElementChild.className = "bx " + (dark ? "bx-sun" : "bx-moon");
  themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  const m = $('meta[name="theme-color"]'); if (m) m.content = dark ? "#0b0f1c" : "#f3f7fb";
}
let saved = null; try { saved = localStorage.getItem("pranavv-theme"); } catch (e) {}
setTheme(saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark"); setTheme(dark);
  try { localStorage.setItem("pranavv-theme", dark ? "dark" : "light"); } catch (e) {}
});

/* ---------- resume overlay ---------- */
const ov = $("#resume-overlay");
const setOv = v => { ov.classList.toggle("open", v); ov.setAttribute("aria-hidden", !v); };
$("#resume-open").addEventListener("click", () => setOv(true));
$("#resume-close").addEventListener("click", () => setOv(false));
ov.addEventListener("click", e => { if (e.target === ov) setOv(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setOv(false); });

/* ---------- contact form opens the visitor's mail app ---------- */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#f-name").value.trim(), mail = $("#f-email").value.trim(), subj = $("#f-subject").value.trim(), msg = $("#f-msg").value.trim();
  if (!name || !mail || !subj || !msg) { $("#form-note").textContent = "Please fill in every field."; return; }
  location.href = `mailto:pranavv0014@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${mail}\n\n${msg}`)}`;
  $("#form-note").textContent = "Opening your email app to send the message.";
});

$("#year").textContent = new Date().getFullYear();
