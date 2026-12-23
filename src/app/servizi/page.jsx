"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/lib/services";
gsap.registerPlugin(ScrollTrigger);

// ─── ICONE SVG (non dipendono da Font Awesome) ─────────────────
function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[0.35em] h-[0.85em] w-[0.85em] shrink-0 text-violet-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-violet-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  );
}

// ─── SOTTOTITOLO HERO: servizio a 360° ─────────────────────────
function Hero360({ className = "" }) {
  return (
    <p className={`border-l-2 border-violet-500/60 pl-4 font-antonio text-xl md:text-2xl xl:text-[clamp(1.35rem,1.4vw,1.7rem)] leading-snug text-zinc-100 max-w-xl xl:max-w-2xl ${className}`}>
      Da foto e video fino a <span className="text-violet-300">siti web e campagne</span>: ti seguiamo{" "}
      <span className="text-violet-300">a 360°</span> nella costruzione della tua presenza visiva, anche online.
    </p>
  );
}

// ─── MEDIA (immagine o video) con dissolvenza al cambio ─────────
function ServiceMedia({ media, label }) {
  return (
    <div key={media.src} className="servizi-fade absolute inset-0">
      {media.type === "video" ? (
        <video src={media.src} autoPlay muted loop playsInline className="h-full w-full object-cover" />
      ) : (
        <img src={media.src} alt={media.alt} className="h-full w-full object-cover" loading="lazy" />
      )}
      {media.overlay !== false && <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />}
      <div className="absolute top-5 left-5">
        <span className="font-montserrat text-[0.55rem] uppercase tracking-[0.4em] text-zinc-300 border border-zinc-700/60 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
          {label}
        </span>
      </div>
    </div>
  );
}

function CtaPreventivo() {
  return (
    <Link href="/contact"
      className="inline-flex self-start items-center gap-2 rounded-full border border-violet-400/40 px-6 py-2.5 font-montserrat text-xs uppercase tracking-[0.25em] text-violet-300 transition hover:bg-violet-900/30 hover:border-violet-400/70">
      Richiedi un preventivo
      <i className="fa-solid fa-arrow-right text-[0.6rem]" />
    </Link>
  );
}

// ─── VOCE DI ACCORDION ─────────────────────────────────────────
function AccordionItem({ id, index, title, open, onToggle, onPreview, children, titleClass = "text-lg md:text-xl" }) {
  return (
    <li id={id} className="scroll-mt-28 border-b border-white/10">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        onMouseEnter={onPreview}
        onFocus={onPreview}
        className="group flex w-full items-center gap-4 py-3.5 text-left"
      >
        {index && (
          <span className="font-montserrat text-[0.55rem] tracking-[0.3em] text-zinc-600 w-5">{index}</span>
        )}
        <span className={`flex-1 font-antonio ${titleClass} tracking-[0.06em] transition ${open ? "text-violet-300" : "text-zinc-100 group-hover:text-violet-200"}`}>
          {title}
        </span>
        <i className={`fa-solid fa-plus text-[0.7rem] text-violet-400/70 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
      </button>
      <div
        id={`${id}-panel`}
        className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className={`pb-4 pr-6 ${index ? "pl-9" : ""}`}>{children}</div>
        </div>
      </div>
    </li>
  );
}

function PanelText({ children, className = "text-sm" }) {
  return <p className={`font-montserrat leading-relaxed text-zinc-300 ${className}`}>{children}</p>;
}

function PanelMedia({ media }) {
  return (
    <div className="lg:hidden mt-3 h-40 overflow-hidden rounded-xl border border-white/10">
      {media.type === "video" ? (
        <video src={media.src} autoPlay muted loop playsInline className="h-full w-full object-cover" />
      ) : (
        <img src={media.src} alt={media.alt} className="h-full w-full object-cover" loading="lazy" />
      )}
    </div>
  );
}

function PlainList({ list, className = "text-sm" }) {
  return (
    <ul className="space-y-2.5">
      {list.map((item) => (
        <li key={item.name} className={`flex gap-3 font-montserrat leading-relaxed text-zinc-300 ${className}`}>
          <CheckIcon />
          <span>
            <span className="text-zinc-100 font-medium">{item.name}</span>
            {item.text && <>: {item.text}</>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function GroupLabel({ children }) {
  return (
    <p className="pt-6 pb-1 font-montserrat text-[0.6rem] uppercase tracking-[0.4em] text-violet-400/80">{children}</p>
  );
}

function Highlight({ highlight, className = "text-sm" }) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-3">
        <ShieldIcon />
        <p className="font-antonio text-xl tracking-[0.06em] text-white">{highlight.title}</p>
      </div>
      <ul className="space-y-2">
        {highlight.items.map((it) => (
          <li key={it} className={`flex gap-3 font-montserrat leading-relaxed text-zinc-200 ${className}`}>
            <CheckIcon />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── SEZIONE SERVIZIO MOBILE/TABLET: titolo, immagine, accordion ─────────────
function MobileServiceSection({ service, openId, setOpenId }) {
  const [preview, setPreview] = useState(null);
  const sectors = service.sectors || [];
  const activeId = sectors.some((s) => s.id === openId) ? openId : preview;
  const active = sectors.find((s) => s.id === activeId);
  const media = active?.media || service.mediaWide || service.media;
  const mediaLabel = active ? active.name : service.label;
  const toggle = (id) => setOpenId(openId === id ? null : id);
  const introId = `${service.id}-servizio`;
  const listId = `${service.id}-elenco`;

  return (
    <section id={`${service.id}-m`} aria-labelledby={`${service.id}-m-title`}
      className="scroll-mt-20 px-5 md:px-8 py-14 max-w-3xl mx-auto">
      <div className="grid gap-8 items-start">

        {/* Titolo */}
        <header className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-montserrat text-[0.55rem] uppercase tracking-[0.5em] text-zinc-600">{service.index}</span>
            <div className="h-px w-8 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
            <i className={`${service.icon} text-violet-400/70 text-xs`} />
          </div>
          <h2 id={`${service.id}-m-title`} className="font-antonio text-5xl md:text-6xl text-white leading-none">{service.label}</h2>
          <p className="font-antonio text-2xl md:text-3xl text-violet-300 leading-tight">{service.subtitle}</p>
        </header>

        {/* Immagine */}
        <div>
          <div className="relative w-full overflow-hidden rounded-3xl border border-white/8 shadow-[0_40px_120px_rgba(0,0,0,0.9)] h-[240px] md:h-[400px]">
            <div className="pointer-events-none absolute inset-0 z-10 rounded-3xl"
              style={{ background: "radial-gradient(ellipse at 60% 40%, rgba(139,92,246,0.12) 0%, transparent 70%)" }} />
            <ServiceMedia media={media} label={mediaLabel} />
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-6">
          <div onMouseLeave={() => setPreview(null)}>
            <ul className="border-t border-white/10">
              <AccordionItem id={`${introId}-m`} title="Il servizio" open={openId === introId}
                onToggle={() => toggle(introId)} onPreview={() => setPreview(null)}>
                <PanelText>{service.intro}</PanelText>
              </AccordionItem>
              {service.list && (
                <AccordionItem id={`${listId}-m`} title={service.listTitle} open={openId === listId}
                  onToggle={() => toggle(listId)} onPreview={() => setPreview(null)}>
                  <PlainList list={service.list} />
                </AccordionItem>
              )}
            </ul>

            {sectors.length > 0 && (
              <>
                <GroupLabel>Settori</GroupLabel>
                <ul className="border-t border-white/10">
                  {sectors.map((sec, i) => (
                    <AccordionItem key={sec.id} id={`${sec.id}-m`} index={String(i + 1).padStart(2, "0")}
                      title={sec.name} open={openId === sec.id}
                      onToggle={() => toggle(sec.id)} onPreview={() => setPreview(sec.id)}>
                      <PanelText>{sec.text}</PanelText>
                      {openId === sec.id && sec.media && <PanelMedia media={sec.media} />}
                    </AccordionItem>
                  ))}
                </ul>
              </>
            )}
          </div>

          {service.highlight && <Highlight highlight={service.highlight} />}
          <CtaPreventivo />
        </div>
      </div>
    </section>
  );
}

// ─── SERVIZI DESKTOP: scorrimento animato con immagine fissa ───
const fs = {
  title: { fontSize: "clamp(3rem, 4.4vw, 5.75rem)" },
  subtitle: { fontSize: "clamp(1.4rem, 1.9vw, 2.4rem)" },
  body: "text-[clamp(1rem,1.1vw,1.3rem)]",
  sector: "text-[clamp(1.15rem,1.45vw,1.75rem)]",
  label: "text-[clamp(0.6rem,0.65vw,0.75rem)]",
};

function DesktopServices({ openId, setOpenId }) {
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState(null);
  const blockRefs = useRef([]);

  useEffect(() => {
    const triggers = blockRefs.current.map((el, i) =>
      el
        ? ScrollTrigger.create({
            trigger: el,
            start: "top center",
            end: "bottom center",
            onToggle: (self) => { if (self.isActive) setActive(i); },
          })
        : null
    );
    return () => triggers.forEach((t) => t && t.kill());
  }, []);

  // Distanza del titolo dall'inizio del blocco: l'immagine parte alla stessa altezza
  const rootRef = useRef(null);
  useEffect(() => {
    const measure = () => {
      const block = blockRefs.current[0];
      const title = block?.querySelector("h2");
      if (!block || !title || !rootRef.current) return;
      const top = title.getBoundingClientRect().top - block.getBoundingClientRect().top;
      rootRef.current.style.setProperty("--servizi-title-top", `${Math.round(top)}px`);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const current = services[active];
  const sector = current.sectors?.find((sec) => sec.id === (preview || openId));
  const overlay = sector?.media;
  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <div ref={rootRef} className="hidden lg:grid grid-cols-2 relative" style={{ "--servizi-title-top": "204px" }}>
      {/* Testi */}
      <div className="pl-12 xl:pl-20 2xl:pl-28 pr-6 xl:pr-10">
        {services.map((s, i) => {
          const isActive = i === active;
          return (
            <div
              key={s.id}
              id={s.id}
              ref={(el) => (blockRefs.current[i] = el)}
              className={`min-h-screen flex flex-col justify-start gap-6 pt-[160px] pb-24 transition-all duration-700 ease-out ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"}`}
            >
              <div className="flex items-center gap-3">
                <span className={`font-montserrat ${fs.label} uppercase tracking-[0.5em] text-zinc-500`}>{s.index}</span>
                <div className="h-px w-10 bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
                <i className={`${s.icon} text-violet-400/70 text-sm`} />
              </div>
              <div>
                <h2 className="font-antonio text-white leading-[0.95]" style={fs.title}>{s.label}</h2>
                <p className="mt-3 font-antonio text-violet-300 leading-tight" style={fs.subtitle}>{s.subtitle}</p>
              </div>
              <div className="h-px w-40 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
              <p className={`font-montserrat ${fs.body} leading-relaxed text-zinc-200 max-w-[42rem] 2xl:max-w-[48rem]`}>{s.intro}</p>

              {s.sectors && (
                <div className="max-w-[42rem] 2xl:max-w-[48rem]" onMouseLeave={() => setPreview(null)}>
                  <p className={`font-montserrat ${fs.label} uppercase tracking-[0.4em] text-violet-400/80 mb-2`}>Settori</p>
                  <ul className="border-t border-white/10">
                    {s.sectors.map((sec, j) => (
                      <AccordionItem key={sec.id} id={sec.id} index={String(j + 1).padStart(2, "0")}
                        title={sec.name} titleClass={fs.sector} open={openId === sec.id}
                        onToggle={() => toggle(sec.id)} onPreview={() => setPreview(sec.id)}>
                        <PanelText className={fs.body}>{sec.text}</PanelText>
                      </AccordionItem>
                    ))}
                  </ul>
                </div>
              )}

              {s.list && (
                <div className="max-w-[42rem] 2xl:max-w-[48rem]">
                  <p className={`font-montserrat ${fs.label} uppercase tracking-[0.4em] text-violet-400/80 mb-3`}>{s.listTitle}</p>
                  <PlainList list={s.list} className={fs.body} />
                </div>
              )}
              {s.highlight && <Highlight highlight={s.highlight} className={fs.body} />}
              <CtaPreventivo />
            </div>
          );
        })}
      </div>

      {/* Immagine fissa */}
      <div className="relative">
        <div className="sticky top-0 h-screen flex items-start pt-[var(--servizi-title-top)] pr-12 xl:pr-20 2xl:pr-28 pl-6 xl:pl-10">
          <div className="relative w-full overflow-hidden rounded-3xl border border-white/8 shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            style={{ height: "min(calc(100vh - var(--servizi-title-top) - 72px), 560px)" }}>
            {services.map((s, i) => (
              <div key={s.id}
                className={`absolute inset-0 transition-all duration-700 ease-out ${i === active && !overlay ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"}`}>
                <img src={(s.mediaDesk || s.media).src} alt={s.media.alt} className="h-full w-full object-cover" />
                {s.media.overlay !== false && <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />}
                <div className="absolute top-5 left-5">
                  <span className="font-montserrat text-[0.6rem] uppercase tracking-[0.4em] text-zinc-300 border border-zinc-700/60 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {s.label}
                  </span>
                </div>
              </div>
            ))}
            {overlay && <ServiceMedia media={overlay} label={sector.name} />}
            <div className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{ background: "radial-gradient(ellipse at 60% 40%, rgba(139,92,246,0.12) 0%, transparent 70%)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── NAVIGAZIONE RAPIDA AI SERVIZI ─────────────────────────────
function scrollToService(id) {
  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
  const el = document.getElementById(isDesktop ? id : `${id}-m`) || document.getElementById(id);
  if (!el) return;
  if (isDesktop) {
    // Su desktop il blocco ha già lo spazio per la barra: lo portiamo in cima,
    // così titolo e immagine risultano allineati
    // offsetTop ignora la traslazione dell'animazione d'ingresso del blocco
    let top = 0;
    for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
    return;
  }
  // Porta l'inizio del contenuto subito sotto la barra di navigazione fissa
  const first = el.firstElementChild || el;
  const headerH = document.querySelector("header")?.offsetHeight || 96;
  const y = first.getBoundingClientRect().top + window.scrollY - headerH - 24;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}

function ArrowDown() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
    </svg>
  );
}

function ServiceNav() {
  return (
    <nav aria-label="Vai al servizio" className="relative z-10 px-5 md:px-8 lg:px-12 xl:px-16 pb-12 lg:pb-16 max-w-7xl mx-auto">
      <p className="mb-4 font-montserrat text-[0.6rem] md:text-[0.65rem] uppercase tracking-[0.4em] text-violet-400/80">
        Vai direttamente al servizio
      </p>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {services.map((s) => {
          const img = (s.mediaWide || s.media).src;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={(e) => { e.preventDefault(); scrollToService(s.id); }}
                className="group relative flex h-28 md:h-36 lg:h-32 xl:h-36 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-4 transition hover:border-violet-400/50"
              >
                <img src={img} alt="" loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-500 group-hover:scale-105 group-hover:opacity-65" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="relative flex items-end justify-between gap-2">
                  <div>
                    <span className="block font-montserrat text-[0.55rem] tracking-[0.35em] text-violet-300/80">{s.index}</span>
                    <span className="block font-antonio text-lg md:text-xl xl:text-2xl tracking-[0.06em] text-white leading-tight">{s.label}</span>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/40 bg-black/40 text-violet-200 transition group-hover:bg-violet-600 group-hover:text-white">
                    <ArrowDown />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ServiceSections() {
  const [openId, setOpenId] = useState(null);

  // Apertura da ancora: /servizi#videomaking (servizio) oppure /servizi#spot (settore)
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const isSector = services.some((s) => s.sectors?.some((sec) => sec.id === id));
      if (isSector) setOpenId(id);
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      setTimeout(() => {
        const el = document.getElementById(isDesktop ? id : `${id}-m`) || document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth", block: isSector ? "center" : "start" });
      }, 300);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <>
      <DesktopServices openId={openId} setOpenId={setOpenId} />
      <div className="lg:hidden divide-y divide-white/5">
        {services.map((s) => (
          <MobileServiceSection key={s.id} service={s} openId={openId} setOpenId={setOpenId} />
        ))}
      </div>
    </>
  );
}

export default function Servizi() {
  return (
    <div className="min-h-screen text-white" style={{ background: "radial-gradient(ellipse at center, #000000 0%, #000000 8%, #1a0533 30%, #3d0b2d 50%, #1a0533 70%, #000000 88%, #000000 100%)" }}>

      {/* ── HERO ── */}
      <div className="relative">

        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-violet-700/35 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/4 right-0 h-48 w-48 rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

        {/* ── MOBILE (< md) ── */}
        <div className="md:hidden relative z-10 flex flex-col px-5 pt-28 pb-8 gap-10">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-6 bg-violet-500 flex-shrink-0" />
              <p className="font-montserrat text-[0.6rem] uppercase tracking-[0.4em] text-violet-400">
                Servizi e settori
              </p>
            </div>
            <h1 className="leading-[1.1] mb-6">
              <span className="block font-antonio text-[3rem] text-white">Creatività,</span>
              <span className="block font-antonio text-[2.3rem] text-zinc-400 italic ml-3">Qualità Professionale</span>
              <span className="block font-antonio text-[3rem] text-violet-300">e Affidabilità.</span>
            </h1>
            <Hero360 className="mb-6" />
            <p className="font-montserrat text-[0.8rem] leading-relaxed text-zinc-200 max-w-[90%]">
              Sviluppiamo progetti visivi seguendo tutte le fasi operative, dalla progettazione alla consegna finale.
              Un unico processo strutturato ci permette di mantenere coerenza, controllo e qualità su ogni contenuto realizzato.
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-5">
              <a href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 px-6 py-3 font-montserrat text-[0.65rem] uppercase tracking-[0.15em] text-white transition">
                Scopri il portfolio
                <i className="fa-solid fa-arrow-right text-[0.6rem]" />
              </a>
              <a href="/contact"
                className="font-montserrat text-[0.65rem] uppercase tracking-[0.15em] text-zinc-500 hover:text-white transition">
                Contattaci →
              </a>
            </div>
          </div>
        </div>

        {/* ── TABLET (md → lg) ── */}
        <div className="hidden md:flex lg:hidden relative z-10 flex-col px-8 pt-24 pb-12 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-6 bg-violet-500 flex-shrink-0" />
              <p className="font-montserrat text-[0.6rem] uppercase tracking-[0.4em] text-violet-400">
                Servizi e settori
              </p>
            </div>
            <h1 className="leading-[1.05]">
              <span className="block font-antonio text-[3.2rem] text-white">Creatività,</span>
              <span className="block font-antonio text-[2.6rem] text-zinc-400 italic ml-4">Qualità Professionale</span>
              <span className="block font-antonio text-[3.2rem] text-violet-300">e Affidabilità.</span>
            </h1>
            <Hero360 className="mt-5" />
          </div>

          <div className="flex gap-3 w-full" style={{ height: "200px" }}>
            <div className="flex-1 rounded-2xl overflow-hidden border border-violet-500/20 shadow-xl">
              <img src="/images/pasta.webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden border border-violet-500/20 shadow-xl mt-6">
              <img src="/images/candela.webp" alt="" className="w-full h-full object-cover object-center" />
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden border border-violet-500/20 shadow-xl">
              <img src="/images/servizi3.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-montserrat text-sm leading-relaxed text-zinc-200 max-w-lg">
              Sviluppiamo progetti visivi seguendo tutte le fasi operative, dalla progettazione alla consegna finale.
              Un unico processo strutturato ci permette di mantenere coerenza, controllo e qualità su ogni contenuto realizzato.
            </p>
            <div className="flex items-center gap-5">
              <a href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 px-6 py-2.5 font-montserrat text-xs uppercase tracking-[0.15em] text-white transition">
                Scopri il portfolio
                <i className="fa-solid fa-arrow-right text-[0.6rem]" />
              </a>
              <a href="/contact"
                className="font-montserrat text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition">
                Contattaci →
              </a>
            </div>
          </div>
        </div>

        {/* ── DESKTOP PICCOLO (lg → xl) — solo testo, no immagini ── */}
        <div className="hidden lg:flex xl:hidden relative z-10 items-center px-12 pt-36 pb-20 min-h-[90svh] max-w-4xl mx-auto">
          <div className="flex flex-col justify-center w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-violet-500 flex-shrink-0" />
              <p className="font-montserrat text-[0.55rem] uppercase tracking-[0.45em] text-violet-400">
                Servizi e settori
              </p>
            </div>
            <h1 className="leading-none mb-6">
              <span className="block font-antonio text-6xl text-white">Creatività,</span>
              <span className="block font-antonio text-5xl text-zinc-400 font-light italic ml-6">Qualità Professionale</span>
              <span className="block font-antonio text-6xl text-violet-300">e Affidabilità.</span>
            </h1>
            <Hero360 className="mb-6" />
            <div className="mb-8 max-w-lg">
              <p className="font-montserrat text-[clamp(0.9rem,1vw,1.15rem)] leading-relaxed text-zinc-200">
                Sviluppiamo progetti visivi seguendo tutte le fasi operative, dalla progettazione alla consegna finale.
                Un unico processo strutturato ci permette di mantenere coerenza, controllo e qualità su ogni contenuto realizzato.
              </p>
            </div>
            <div className="flex items-center gap-5 mb-8">
              <a href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 px-6 py-2.5 font-montserrat text-xs uppercase tracking-[0.2em] text-white transition">
                Scopri il portfolio
                <i className="fa-solid fa-arrow-right text-[0.6rem]" />
              </a>
              <a href="/contact"
                className="font-montserrat text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition">
                Contattaci →
              </a>
            </div>
          </div>
        </div>

        {/* ── DESKTOP GRANDE (xl+) ── */}
        <div className="hidden xl:flex relative z-10 items-center px-16 pt-36 pb-20 min-h-[100svh] max-w-7xl mx-auto gap-12">
          <div className="flex-1 flex flex-col justify-center min-w-0 max-w-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-violet-500 flex-shrink-0" />
              <p className="font-montserrat text-[0.55rem] uppercase tracking-[0.45em] text-violet-400">
                Servizi e settori
              </p>
            </div>
            <h1 className="leading-none mb-6">
              <span className="block font-antonio text-5xl xl:text-6xl text-white">Creatività,</span>
              <span className="block font-antonio text-4xl xl:text-5xl text-zinc-400 font-light italic ml-6">Qualità Professionale</span>
              <span className="block font-antonio text-5xl xl:text-6xl text-violet-300">e Affidabilità.</span>
            </h1>
            <Hero360 className="mb-6" />
            <div className="mb-8 max-w-lg">
              <p className="font-montserrat text-[clamp(0.9rem,1vw,1.15rem)] leading-relaxed text-zinc-200">
                Sviluppiamo progetti visivi seguendo tutte le fasi operative, dalla progettazione alla consegna finale.
                Un unico processo strutturato ci permette di mantenere coerenza, controllo e qualità su ogni contenuto realizzato.
              </p>
            </div>
            <div className="flex items-center gap-5">
              <a href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 px-6 py-2.5 font-montserrat text-xs uppercase tracking-[0.2em] text-white transition">
                Scopri il portfolio
                <i className="fa-solid fa-arrow-right text-[0.6rem]" />
              </a>
              <a href="/contact"
                className="font-montserrat text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition">
                Contattaci →
              </a>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-4 h-full py-10">
            <div className="flex flex-col justify-start flex-1 max-w-[220px] xl:max-w-[260px]" style={{ height: "62vh" }}>
              <div className="relative w-full rounded-2xl overflow-hidden border border-violet-500/15"
                style={{ height: "75%", boxShadow: "0 0 40px rgba(139,92,246,0.12)" }}>
                <img src="/images/pasta.webp" alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>
            <div className="flex flex-col justify-center flex-1 max-w-[220px] xl:max-w-[260px]" style={{ height: "62vh" }}>
              <div className="relative w-full rounded-2xl overflow-hidden border border-violet-500/15"
                style={{ height: "85%", boxShadow: "0 0 40px rgba(139,92,246,0.12)" }}>
                <img src="/images/candela.webp" alt="" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>
            <div className="flex flex-col justify-end flex-1 max-w-[220px] xl:max-w-[260px]" style={{ height: "62vh" }}>
              <div className="relative w-full rounded-2xl overflow-hidden border border-violet-500/15"
                style={{ height: "70%", boxShadow: "0 0 40px rgba(139,92,246,0.12)" }}>
                <img src="/images/servizi3.jpg" alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>

        <div className="hidden xl:block absolute left-6 top-1/2 -translate-y-1/2 h-28 w-px bg-gradient-to-b from-transparent via-violet-500/40 to-transparent" />
      </div>

      <ServiceNav />

      <style jsx global>{`
        @keyframes servizi-fade-in {
          from { opacity: 0; transform: scale(1.03); }
          to   { opacity: 1; transform: scale(1); }
        }
        .servizi-fade { animation: servizi-fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        @media (prefers-reduced-motion: reduce) { .servizi-fade { animation: none; } }
      `}</style>

      <ServiceSections />
    </div>
  );
}