/* ================= EDIT THESE ================= */
const CONFIG = {
  phone: "919999999999",            // WhatsApp number, country code, no + or spaces
  displayPhone: "+91 99999 99999",
  currency: "₹"
};
// color = tile background. Add assets/products/<slug>.jpg to show a real photo.
const PRODUCTS = [
  {id:1,slug:"whole-skin",name:"Whole Chicken",sub:"with skin",cat:"Whole",price:260,unit:"kg",desc:"Farm-fresh, cleaned and ready to cook.",tag:"Best seller",color:"#eadcbc"},
  {id:2,slug:"whole-skinless",name:"Whole Chicken",sub:"skinless",cat:"Whole",price:290,unit:"kg",desc:"Skin removed, cleaned and dressed.",color:"#dfe7d1"},
  {id:3,slug:"curry-cut",name:"Curry Cut",cat:"Cuts",price:280,unit:"kg",desc:"Bone-in pieces, perfect for curries.",color:"#f1d9c3"},
  {id:4,slug:"breast",name:"Boneless Breast",cat:"Cuts",price:380,unit:"kg",desc:"Lean, tender and high in protein.",color:"#e6e0cf"},
  {id:5,slug:"leg-thigh",name:"Leg & Thigh",cat:"Cuts",price:320,unit:"kg",desc:"Juicy bone-in pieces for roasting and grilling.",color:"#d9e3d6"},
  {id:6,slug:"wings",name:"Wings",cat:"Cuts",price:240,unit:"kg",desc:"Great for fry, tandoor and BBQ.",color:"#f2d7a6"},
  {id:7,slug:"liver-gizzard",name:"Liver & Gizzard",cat:"Extras",price:180,unit:"kg",desc:"Fresh, cleaned and packed.",color:"#e5ccc2"},
  {id:8,slug:"eggs",name:"Farm Eggs",cat:"Extras",price:9,unit:"piece",desc:"Collected daily from our farm.",tag:"New",color:"#f4eac8"}
];
/* ============================================== */

(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => CONFIG.currency + (Math.round(n * 100) / 100).toLocaleString("en-IN");
const wa = t => `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(t)}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = !!(window.gsap && window.ScrollTrigger);
let lenis = null;

/* ---------- Shop + cart (works even without animation libs) ---------- */
let cart = {}; try { cart = JSON.parse(localStorage.getItem("ftf-cart") || "{}"); } catch (e) {}
const qtys = {}; PRODUCTS.forEach(p => qtys[p.id] = p.unit === "kg" ? 1 : 12);
const stepOf = p => p.unit === "kg" ? .5 : 6;
let cat = "All";

function renderFilters() {
  const cats = ["All", ...new Set(PRODUCTS.map(p => p.cat))];
  $("#filters").innerHTML = cats.map(c => `<button class="${c === cat ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
}
const qLabel = p => qtys[p.id] + (p.unit === "kg" ? " kg" : " pcs");
function renderProducts() {
  $("#products").innerHTML = PRODUCTS.filter(p => cat === "All" || p.cat === cat).map((p, i) => `
    <article class="prod">
      <div class="media" style="--c:${p.color}">
        <span class="num">${String(p.id).padStart(2, "0")}</span>${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
        <span class="bignum">${String(p.id).padStart(2, "0")}</span>
        <img src="assets/products/${p.slug}.jpg" alt="${p.name} ${p.sub || ""}" loading="lazy" onerror="this.remove()">
      </div>
      <div><h3>${p.name}${p.sub ? ` <em style="font-weight:300;color:var(--muted)">${p.sub}</em>` : ""}</h3></div>
      <p>${p.desc}</p>
      <div class="p-row"><div class="price">${money(p.price)} <small>/ ${p.unit}</small></div>
        <div class="qty"><button data-m="${p.id}" aria-label="Less">−</button><span id="q${p.id}">${qLabel(p)}</span><button data-p="${p.id}" aria-label="More">+</button></div></div>
      <button class="btn add" data-a="${p.id}">Add to order</button>
    </article>`).join("");
  if (hasGsap && !reduce) gsap.from("#products .prod", {y: 40, opacity: 0, duration: .8, stagger: .07, ease: "power3.out", clearProps: "all"});
}
function save() { try { localStorage.setItem("ftf-cart", JSON.stringify(cart)); } catch (e) {} }
function renderCart() {
  const ids = Object.keys(cart).filter(id => PRODUCTS.some(p => p.id == id));
  let total = 0;
  $("#items").innerHTML = ids.length ? ids.map(id => {
    const p = PRODUCTS.find(x => x.id == id), q = cart[id], line = p.price * q; total += line;
    return `<div class="item"><div><b>${p.name}${p.sub ? " (" + p.sub + ")" : ""}</b><small>${q} ${p.unit === "kg" ? "kg" : "pcs"} × ${money(p.price)}</small></div><div style="text-align:right"><b>${money(line)}</b><small><a data-r="${id}">Remove</a></small></div></div>`;
  }).join("") : `<p class="empty">Your cart is empty.</p>`;
  $("#total").textContent = money(total);
  $("#count").textContent = ids.length;
  $("#cbText").textContent = ids.length + (ids.length === 1 ? " item" : " items") + " · " + money(total);
  $("#cartBar").classList.toggle("on", ids.length > 0);
}
function setDrawer(open) {
  $("#drawer").classList.toggle("on", open);
  document.body.classList.toggle("drawer-open", open);
  $("#overlay").classList.toggle("on", open);
  if (lenis) open ? lenis.stop() : lenis.start();
}
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  if (lenis) open ? lenis.stop() : lenis.start();
}

document.addEventListener("click", e => {
  const t = e.target.closest("[data-c],[data-p],[data-m],[data-a],[data-r]"); if (!t) return;
  const d = t.dataset;
  if (d.c) { cat = d.c; renderFilters(); renderProducts(); }
  if (d.p) { const p = PRODUCTS.find(x => x.id == d.p); qtys[p.id] += stepOf(p); $("#q" + p.id).textContent = qLabel(p); }
  if (d.m) { const p = PRODUCTS.find(x => x.id == d.m); qtys[p.id] = Math.max(stepOf(p), qtys[p.id] - stepOf(p)); $("#q" + p.id).textContent = qLabel(p); }
  if (d.a) {
    const p = PRODUCTS.find(x => x.id == d.a); cart[p.id] = (cart[p.id] || 0) + qtys[p.id]; save(); renderCart();
    t.textContent = "Added ✓"; t.classList.add("done");
    setTimeout(() => { t.textContent = "Add to order"; t.classList.remove("done"); }, 1200);
  }
  if (d.r) { delete cart[d.r]; save(); renderCart(); }
});
$("#openCart").onclick = () => setDrawer(true);
$("#cartBar").onclick = () => setDrawer(true);
$("#closeCart").onclick = $("#overlay").onclick = () => setDrawer(false);
$("#burger").onclick = () => setMenu(!document.body.classList.contains("menu-open"));
$$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") { setDrawer(false); setMenu(false); } });

$("#orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const ids = Object.keys(cart); if (!ids.length) return alert("Please add at least one item.");
  let total = 0;
  const lines = ids.map(id => { const p = PRODUCTS.find(x => x.id == id), q = cart[id]; total += p.price * q; return `• ${p.name}${p.sub ? " (" + p.sub + ")" : ""} – ${q} ${p.unit === "kg" ? "kg" : "pcs"} (${money(p.price * q)})`; });
  const msg = `Hello! I'd like to order:\n\n${lines.join("\n")}\n\nEstimated total: ${money(total)}\n\nName: ${$("#cname").value}\nPhone: ${$("#cphone").value}\nAddress: ${$("#caddr").value}\nPreferred slot: ${$("#cslot").value}`;
  window.open(wa(msg), "_blank");
});
$("#wsForm").addEventListener("submit", e => {
  e.preventDefault(); const f = new FormData(e.target);
  window.open(wa(`Hello! Wholesale enquiry:\n\nBusiness: ${f.get("biz")}\nType: ${f.get("type")}\nWeekly quantity: ${f.get("qty")} kg\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\n\nPlease send a quote.`), "_blank");
});

/* ---------- Enquiry (for people who just want to ask something) ---------- */
const enq = $("#enqModal");
function setEnq(open) {
  enq.classList.toggle("on", open);
  if (lenis) open ? lenis.stop() : lenis.start();
  if (open) setTimeout(() => $("#enqForm input").focus(), 350);
}
$("#openEnq").addEventListener("click", () => setEnq(true));
$("#menuEnq").addEventListener("click", e => { e.preventDefault(); setMenu(false); setTimeout(() => setEnq(true), 200); });
$("#closeEnq").addEventListener("click", () => setEnq(false));
enq.addEventListener("click", e => { if (e.target === enq) setEnq(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setEnq(false); });
$("#enqWa").href = wa("Hi! I have a question about your chicken.");
$("#enqCall").href = "tel:+" + CONFIG.phone;
$("#enqForm").addEventListener("submit", e => {
  e.preventDefault(); const f = new FormData(e.target);
  const msg = `Hello! I have an enquiry.\n\nTopic: ${f.get("topic")}\n${f.get("msg") ? "Message: " + f.get("msg") + "\n" : ""}\nName: ${f.get("name")}\nPhone: ${f.get("phone")}`;
  window.open(wa(msg), "_blank");
});
renderFilters(); renderProducts(); renderCart();
addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 60), {passive: true});

/* ---------- Animation engine ---------- */
const pre = $("#pre");
if (!hasGsap) { pre.remove(); return; }
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize: true});
document.documentElement.classList.add("anim");

if (!reduce && window.Lenis) {
  lenis = new Lenis({lerp: .085, wheelMultiplier: .95});
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href"); if (id.length < 2) return;
  const el = $(id); if (!el) return; e.preventDefault();
  lenis ? lenis.scrollTo(el, {offset: id === "#story" ? -72 : -40, duration: 1.6}) : el.scrollIntoView({behavior: "smooth"});
}));

/* initial hidden states */
if ($(".hero")) { gsap.set(".ln>span", {yPercent: 115}); gsap.set("[data-in]", {opacity: 0, y: 30}); }

/* preloader -> hero intro (with a safety net so the site can never stay hidden) */
let introDone = false;
function intro() {
  if (introDone) return; introDone = true;
  gsap.to(pre, {yPercent: -100, duration: .9, ease: "power4.inOut", onComplete() { pre.remove(); lenis && lenis.start(); ScrollTrigger.refresh(); }});
  if ($(".hero")) {
    gsap.to(".ln>span", {yPercent: 0, duration: 1.3, ease: "power4.out", stagger: .12, delay: .45});
    gsap.to("[data-in]", {opacity: 1, y: 0, duration: 1, stagger: .1, delay: .85, ease: "power3.out"});
    gsap.from(".hero-art", {scale: 1.12, duration: 2.6, ease: "power3.out"});
  }
  gsap.delayedCall(.6, () => window.__journeyReady && window.__journeyReady());
}
const c = {v: 0};
gsap.to(c, {v: 100, duration: reduce ? .2 : 1.5, ease: "power2.inOut",
  onUpdate() { $("#preCount").textContent = Math.round(c.v); $("#preBar").style.width = c.v + "%"; },
  onComplete: intro});
// Safety net: if animation frames are paused (background tab, preview pane), force everything visible.
setTimeout(() => {
  if (document.body.contains(pre)) {
    introDone = true;
    pre.remove(); lenis && lenis.start();
    if ($(".hero")) { gsap.set(".ln>span", {yPercent: 0}); gsap.set("[data-in]", {opacity: 1, y: 0}); }
    window.__journeyReady && window.__journeyReady();
  }
}, 4500);

if ($(".hero")) {
/* hero parallax (scroll + mouse) */
const layers = [[".px-sun", 40], [".px-1", 60], [".px-2", 110], [".px-3", 170], [".px-4", 240]];
layers.forEach(([s, y]) => gsap.to(s, {y: -y * .6, ease: "none", scrollTrigger: {trigger: ".hero", start: "top top", end: "bottom top", scrub: true}}));
gsap.to(".hero-in", {yPercent: 18, opacity: .2, ease: "none", scrollTrigger: {trigger: ".hero", start: "top top", end: "bottom top", scrub: true}});
if (matchMedia("(pointer:fine)").matches && !reduce) {
  const qx = layers.map(([s], i) => gsap.quickTo(s, "x", {duration: 1.2, ease: "power3.out"}));
  $(".hero").addEventListener("mousemove", e => {
    const nx = e.clientX / innerWidth - .5; layers.forEach((l, i) => qx[i](nx * -(10 + i * 14)));
  });
}

}

/* scroll-lit statement */
$$("[data-words]").forEach(el => {
  el.innerHTML = el.textContent.replace(/\*(.+?)\*/g, "<em>$1</em>");
  const wrap = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement("span"); s.className = "w"; s.textContent = w; f.append(s); } });
      n.replaceWith(f);
    } else wrap(n);
  });
  wrap(el);
  gsap.fromTo($$(".w", el), {opacity: .14}, {opacity: 1, stagger: .06, ease: "none", scrollTrigger: {trigger: el, start: "top 82%", end: "bottom 50%", scrub: true}});
});

/* reveals */
$$("[data-reveal]").forEach(el => gsap.from(el, {y: 56, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: {trigger: el, start: "top 90%"}}));
$$("[data-stagger]").forEach(el => gsap.from(el.children, {y: 40, opacity: 0, duration: 1, stagger: .12, ease: "power3.out", scrollTrigger: {trigger: el, start: "top 88%"}}));
$$("[data-count]").forEach(el => {
  const end = +el.dataset.count, pre_ = el.dataset.prefix || "", suf = el.dataset.suffix || "", o = {v: 0};
  ScrollTrigger.create({trigger: el, start: "top 90%", once: true, onEnter: () => gsap.to(o, {v: end, duration: 2, ease: "power2.out", onUpdate: () => el.textContent = pre_ + Math.round(o.v) + suf})});
});
gsap.fromTo(".farm-media img, .farm-ph", {scale: 1.18}, {scale: 1, ease: "none", scrollTrigger: {trigger: ".farm-media", start: "top bottom", end: "bottom top", scrub: true}});

/* magnetic buttons (normal system cursor is kept) */
if (matchMedia("(pointer:fine)").matches && !reduce) {
  $$(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => { const r = el.getBoundingClientRect(); gsap.to(el, {x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: "power3.out"}); });
    el.addEventListener("mouseleave", () => gsap.to(el, {x: 0, y: 0, duration: .8, ease: "elastic.out(1,.4)"}));
  });
}

/* ---------- Auto-playing journey (4 scenes) — plays when the visitor reaches it ---------- */
{
  const sc = [1, 2, 3, 4].map(i => $("#sc" + i)), strip = $("#strip"), truck = $("#truck2"), big = $("#big2"), sub = $("#sub2"),
        ghost = $("#ghost"), pl = $("#paneL"), pr = $("#paneR"), egg = $("#egg"), ms = $$("#ms li"), tk = $("#tk"),
        cos = $$(".co"), go = $("#go"), bar = $("#pbar"), replay = $("#replay");
  const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  // ONE FULL CYCLE = FAST + SLOW + HOLD + 2*FADE = 2.4 + 19 + 6 + 2*0.7 = about 29 seconds
  const FAST = 2.4;  // slide 1 (the crane scene) — quicker
  const SLOW = 19;   // slides 2, 3 and 4 — slower and calmer
  const SPLIT = .22; // where slide 1 ends and slide 2 begins
  const HOLD = 6;    // finished screen with the Order button, before it starts over
  const FADE = 0.7;  // fade out / fade in between rounds
  function render(p) {
    sc[0].style.opacity = 1 - seg(p, .2, .26);
    sc[1].style.opacity = seg(p, .2, .27) * (1 - seg(p, .5, .56));
    sc[2].style.opacity = seg(p, .5, .56) * (1 - seg(p, .74, .8));
    sc[3].style.opacity = seg(p, .74, .8);
    const t = seg(p, .22, .5), W = strip.clientWidth;
    truck.style.transform = `translateX(${-260 + t * (W + 280)}px)`;
    const a = seg(p, .26, .34);
    big.style.opacity = a; big.style.transform = `translateY(${(1 - a) * 36}px)`;
    sub.style.opacity = seg(p, .34, .42);
    ghost.style.transform = `translateX(${-t * 6}%)`;
    const o = seg(p, .5, .57), m = seg(p, .57, .74), H = sc[2].clientHeight;
    pl.style.transform = `translateX(${-(1 - o) * 100}%)`;
    pr.style.transform = `translateX(${(1 - o) * 100}%)`;
    egg.style.opacity = o; egg.style.transform = `translateY(${24 + m * (H - 80)}px)`;
    ms.forEach((li, i) => li.classList.toggle("on", m >= i / ms.length + .04));
    const d = seg(p, .78, .97);
    tk.setAttribute("transform", `translate(0 ${520 - d * 700})`);
    cos.forEach((c, i) => c.classList.toggle("on", p > .8 + i * .04));
    go.classList.toggle("on", p >= .995); // order button only once the animation has finished
    bar.style.width = (p * 100) + "%";
  }
  const state = {p: 0};
  let tween = null;
  function play() {
    if (tween) tween.kill();
    state.p = 0; render(0);
    const tick = () => render(state.p);
    const veil = $("#veil");
    gsap.set(veil, {opacity: 0});
    tween = gsap.timeline({repeat: reduce ? 0 : -1})   // loops forever (once only if Reduce Motion is on)
      .to(state, {p: SPLIT, duration: FAST, ease: "none", onUpdate: tick})
      .to(state, {p: 1, duration: SLOW, ease: "none", onUpdate: tick});
    if (!reduce) tween
      .to(state, {p: 1, duration: HOLD})                       // hold the final screen with the Order button showing
      .to(veil, {opacity: 1, duration: FADE, ease: "power1.inOut"}) // fade out
      .add(() => { state.p = 0; render(0); })                  // jump back to slide 1 while hidden
      .to(veil, {opacity: 0, duration: FADE, ease: "power1.inOut"}); // fade back in, then it plays again
  }
  render(0);
  replay.addEventListener("click", play);
  if (reduce) { replay.classList.add("on"); replay.textContent = "▶ Play the journey"; }
  else {
    let ready = false, pending = false;
    window.__journeyReady = () => { ready = true; if (pending) { pending = false; play(); } };
    ScrollTrigger.create({trigger: "#stage", start: "top 40%", once: true, onEnter: () => ready ? play() : (pending = true)});
    // save battery: pause the loop while the journey is scrolled out of view, resume when it's back
    ScrollTrigger.create({trigger: "#stage", start: "top bottom", end: "bottom top", onToggle: s => tween && tween.paused(!s.isActive)});
  }
}
})();
