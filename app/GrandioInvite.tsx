"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { LogoMark } from "./Logo";

type Locale = "ro" | "en";
type PackageKey = "standard" | "premium" | "print";

const copy = {
  ro: {
    skip: "Sari la conținut",
    nav: [
      ["Modele", "#modele"],
      ["Beneficii", "#beneficii"],
      ["Pachete", "#pachete"],
      ["Întrebări", "#intrebari"],
      ["Contact", "#contact"],
    ],
    menu: "Deschide meniul",
    closeMenu: "Închide meniul",
    heroEyebrow: "Invitații digitale pentru momente memorabile",
    heroTitleA: "Povestea voastră,",
    heroTitleB: "spusă grandios.",
    heroBody:
      "O invitație online elegantă, creată în jurul vostru — de la primul gest până la ultimul răspuns primit.",
    explore: "Descoperă modelele",
    how: "Cum funcționează",
    scroll: "Descoperă GrandioInvite",
    weddingOf: "Nunta",
    names: "Alina & Robert",
    date: "10 august 2027",
    place: "Villa Valentini · Toscana",
    countdown: ["zile", "ore", "minute", "secunde"],
    modelsKicker: "Colecția Grandio",
    modelsTitle: "Un model pentru fiecare poveste.",
    modelsBody:
      "Alege o direcție care vă reprezintă. Fiecare model este adaptat cu textul, imaginile, paleta și detaliile evenimentului vostru.",
    modelCta: "Vezi detaliile",
    modelDemoCta: "Deschide demo",
    modelsNote: "Colecție în dezvoltare · Modele noi adăugate periodic",
    benefitsKicker: "De ce GrandioInvite",
    benefitsTitle: "Frumos pentru invitați. Simplu pentru voi.",
    benefits: [
      ["Design cu adevărat personal", "Culori, fonturi, ilustrații și atmosferă adaptate evenimentului vostru."],
      ["RSVP în timp real", "Confirmările sunt organizate automat într-un dashboard clar și ușor de urmărit."],
      ["O singură distribuire", "Trimiteți invitația prin WhatsApp, mesaj sau e-mail, printr-un link personal."],
      ["Perfectă pe orice ecran", "Experiență fluidă pe telefon, tabletă și desktop, fără aplicații de instalat."],
      ["Pentru invitați internaționali", "Invitația poate fi creată în română, engleză sau în ambele limbi."],
      ["Mai mult timp pentru voi", "Calendar, hartă, countdown și toate detaliile importante într-un singur loc."],
    ],
    includesKicker: "Mai mult decât o invitație",
    includesTitle: "Tot ce primește invitația voastră",
    includes: [
      "Plic digital care se desface la atingere",
      "Povestea voastră în imagini",
      "Dress code ilustrat",
      "Muzică sau mesaj audio, la alegere",
      "RSVP cu dashboard live",
      "Hartă, calendar și countdown",
      "Verificare umană înainte de publicare",
      "Datele invitaților șterse după eveniment",
    ],
    processKicker: "Cum funcționează",
    processTitle: "De la «ne place» la «trimitem invitațiile».",
    steps: [
      ["01", "Alegeți direcția", "Selectați modelul sau pachetul care se potrivește cel mai bine evenimentului."],
      ["02", "Îl facem al vostru", "Ne trimiteți detaliile, iar noi personalizăm fiecare element și rafinăm designul împreună."],
      ["03", "Publicăm și invitați", "După verificarea finală, primiți linkul personal și urmăriți confirmările în timp real."],
    ],
    pricingKicker: "Alegeți experiența",
    pricingTitle: "Trei pachete. Un singur rezultat: wow.",
    pricingBody: "Indiferent de pachet, primiți o invitație atent construită, optimizată pentru orice ecran.",
    packages: {
      standard: {
        name: "Standard",
        note: "Pornim de la un model GrandioInvite și îl adaptăm poveștii voastre.",
        items: ["Design adaptat evenimentului", "RSVP și dashboard live", "Hartă, calendar și countdown", "2 runde de revizii"],
        price: "745 RON",
        cta: "Alege Standard",
      },
      premium: {
        name: "Premium",
        badge: "Cel mai ales",
        note: "Libertate creativă completă și o invitație construită în jurul stilului vostru.",
        items: ["Tot ce include Standard", "Design complet personalizat", "Animații și plic digital", "Opțiune multilingvă", "3 runde de revizii"],
        price: "1.300 RON",
        cta: "Alege Premium",
      },
      print: {
        name: "Print & Digital",
        note: "Experiența Premium, completată de invitații tipărite în același stil.",
        items: ["Invitație digitală Premium", "30 de invitații tipărite", "Posibilitate de suplimentare", "4 runde de revizii"],
        price: "1.745 RON",
        cta: "Alege Print & Digital",
      },
    },
    secure: "Plată online securizată prin NETOPIA Payments",
    faqKicker: "Întrebări frecvente",
    faqTitle: "Clar, înainte să începem.",
    faqs: [
      ["Cât durează realizarea unei invitații?", "În mod obișnuit, prima versiune este gata în 5–7 zile lucrătoare după primirea tuturor materialelor. Pentru un design complet personalizat, stabilim calendarul împreună."],
      ["Pot schimba textele după publicare?", "Da. Corecturile minore pot fi făcute și după publicare. Numărul rundelor de revizii incluse depinde de pachetul ales."],
      ["Cum primesc confirmările invitaților?", "Răspunsurile RSVP sunt centralizate într-un dashboard live. Veți putea vedea participanții, însoțitorii și preferințele comunicate."],
      ["Invitația poate avea două limbi?", "Da. Putem crea o experiență în română, engleză sau bilingvă, astfel încât fiecare invitat să aleagă limba potrivită."],
      ["Cum se face plata?", "Pachetul ales se achită online, în siguranță, prin NETOPIA Payments. Detaliile comenzii și confirmarea plății sunt trimise automat pe e-mail."],
    ],
    contactKicker: "Începem povestea?",
    contactTitle: "Tot ce trebuie să faceți este să spuneți „da”.",
    contactBody: "Spuneți-ne câteva lucruri despre eveniment, iar noi revenim cu următorii pași și recomandarea potrivită.",
    contactLinks: ["Instagram", "WhatsApp", "Întrebări frecvente"],
    form: {
      package: "Pachetul ales",
      firstName: "Prenume",
      lastName: "Nume",
      email: "E-mail",
      phone: "Telefon",
      message: "Cum v-ați dori să arate invitația?",
      placeholder: "Culori, atmosferă, locație, data evenimentului sau orice idee care vă reprezintă...",
      consent: "Sunt de acord ca datele mele să fie folosite pentru a primi răspuns la această solicitare.",
      send: "Trimite solicitarea",
      sending: "Se trimite...",
      required: "Câmp obligatoriu",
      successTitle: "Vă mulțumim!",
      successBody: "Solicitarea a fost înregistrată. Revenim curând pentru a construi împreună invitația voastră.",
      again: "Trimite o altă solicitare",
      error: "Solicitarea nu a putut fi trimisă. Verificați conexiunea și încercați din nou, sau scrieți-ne direct pe WhatsApp.",
    },
    footerTitle: "O invitație care spune povestea voastră.",
    footerCta: "Alegeți pachetul și să începem",
    legal: ["Termeni și condiții", "Politica de confidențialitate", "Politica de cookies", "ANPC", "Soluționarea online a litigiilor"],
    rights: "© 2026 GrandioInvite. Toate drepturile rezervate.",
  },
  en: {
    skip: "Skip to content",
    nav: [
      ["Designs", "#modele"],
      ["Benefits", "#beneficii"],
      ["Packages", "#pachete"],
      ["FAQ", "#intrebari"],
      ["Contact", "#contact"],
    ],
    menu: "Open menu",
    closeMenu: "Close menu",
    heroEyebrow: "Digital invitations for unforgettable moments",
    heroTitleA: "Your story,",
    heroTitleB: "told grandly.",
    heroBody:
      "An elegant online invitation designed around you — from the first impression to the very last reply.",
    explore: "Explore the designs",
    how: "How it works",
    scroll: "Discover GrandioInvite",
    weddingOf: "The wedding of",
    names: "Alina & Robert",
    date: "10 August 2027",
    place: "Villa Valentini · Tuscany",
    countdown: ["days", "hours", "minutes", "seconds"],
    modelsKicker: "The Grandio collection",
    modelsTitle: "A design for every story.",
    modelsBody:
      "Choose a direction that feels like you. Every design is adapted with your wording, imagery, palette and event details.",
    modelCta: "View details",
    modelDemoCta: "Open demo",
    modelsNote: "Collection in progress · New designs added regularly",
    benefitsKicker: "Why GrandioInvite",
    benefitsTitle: "Beautiful for your guests. Effortless for you.",
    benefits: [
      ["Truly personal design", "Colors, fonts, illustrations and atmosphere tailored to your celebration."],
      ["Real-time RSVP", "Guest replies are automatically organized in one clear, easy-to-follow dashboard."],
      ["Share it once", "Send the invitation via WhatsApp, message or email using one personal link."],
      ["Perfect on every screen", "A seamless experience on mobile, tablet and desktop, with nothing to install."],
      ["Made for international guests", "Your invitation can be created in Romanian, English or both languages."],
      ["More time for what matters", "Calendar, map, countdown and every important detail in one place."],
    ],
    includesKicker: "More than an invitation",
    includesTitle: "Everything your invitation can include",
    includes: [
      "A digital envelope that opens at a touch",
      "Your story told through images",
      "Illustrated dress code",
      "Music or a personal audio message",
      "RSVP with a live dashboard",
      "Map, calendar and countdown",
      "A human review before publishing",
      "Guest data deleted after the event",
    ],
    processKicker: "How it works",
    processTitle: "From “we love it” to “the invites are sent”.",
    steps: [
      ["01", "Choose your direction", "Pick the design or package that best fits the atmosphere of your event."],
      ["02", "We make it yours", "Share the details, then we personalize every element and refine the design together."],
      ["03", "Publish and invite", "After the final check, you receive your personal link and follow replies in real time."],
    ],
    pricingKicker: "Choose your experience",
    pricingTitle: "Three packages. One result: wow.",
    pricingBody: "Whichever package you choose, your invitation is thoughtfully designed and optimized for every screen.",
    packages: {
      standard: {
        name: "Standard",
        note: "We start from a GrandioInvite design and adapt it to your story.",
        items: ["Design tailored to your event", "RSVP and live dashboard", "Map, calendar and countdown", "2 revision rounds"],
        price: "745 RON",
        cta: "Choose Standard",
      },
      premium: {
        name: "Premium",
        badge: "Most popular",
        note: "Complete creative freedom and an invitation built around your personal style.",
        items: ["Everything in Standard", "Fully custom design", "Animations and digital envelope", "Multilingual option", "3 revision rounds"],
        price: "1,300 RON",
        cta: "Choose Premium",
      },
      print: {
        name: "Print & Digital",
        note: "The Premium experience, completed by printed invitations in the same visual style.",
        items: ["Premium digital invitation", "30 printed invitations", "Option to order more", "4 revision rounds"],
        price: "1,745 RON",
        cta: "Choose Print & Digital",
      },
    },
    secure: "Secure online payment through NETOPIA Payments",
    faqKicker: "Frequently asked questions",
    faqTitle: "Everything clear before we begin.",
    faqs: [
      ["How long does an invitation take?", "The first version is usually ready within 5–7 business days after we receive all materials. For fully custom work, we agree on the timeline together."],
      ["Can I change the wording after publishing?", "Yes. Minor corrections can also be made after publishing. The number of included revision rounds depends on your package."],
      ["How do I receive guest confirmations?", "RSVP replies are collected in a live dashboard where you can see attendees, plus-ones and any preferences they share."],
      ["Can the invitation have two languages?", "Yes. We can create a Romanian, English or bilingual experience so every guest can choose their preferred language."],
      ["How do payments work?", "Your chosen package is paid securely online through NETOPIA Payments. Order details and payment confirmation are sent automatically by email."],
    ],
    contactKicker: "Shall we begin?",
    contactTitle: "All you have to do is say “yes”.",
    contactBody: "Tell us a little about your event and we’ll reply with the next steps and the right recommendation.",
    contactLinks: ["Instagram", "WhatsApp", "Frequently asked questions"],
    form: {
      package: "Selected package",
      firstName: "First name",
      lastName: "Last name",
      email: "Email",
      phone: "Phone",
      message: "How would you like your invitation to look?",
      placeholder: "Colors, atmosphere, venue, event date or any idea that feels like you...",
      consent: "I agree that my information may be used to reply to this request.",
      send: "Send request",
      sending: "Sending...",
      required: "Required field",
      successTitle: "Thank you!",
      successBody: "Your request has been recorded. We’ll be in touch soon to create your invitation together.",
      again: "Send another request",
      error: "We couldn't send your request. Please check your connection and try again, or message us directly on WhatsApp.",
    },
    footerTitle: "An invitation that tells your story.",
    footerCta: "Choose your package and let’s begin",
    legal: ["Terms & Conditions", "Privacy Policy", "Cookie Policy", "ANPC", "Online Dispute Resolution"],
    rights: "© 2026 GrandioInvite. All rights reserved.",
  },
} as const;

const modelCards = [
  { className: "model-sienna", edition: "01", title: "Sienna", subtitle: "Warm · Editorial", first: "Ana", second: "Andrei" },
  { className: "model-nocturne", edition: "02", title: "Nocturne", subtitle: "Bold · Cinematic", first: "Mara", second: "Victor" },
  { className: "model-lumiere", edition: "03", title: "Lumière", subtitle: "Soft · Botanical", first: "Sofia", second: "Luca" },
  { className: "model-amour", edition: "04", title: "Amour Rouge", subtitle: "Romantic · Editorial", first: "Cristina", second: "Mihai-Daniel", slug: "amour-rouge" },
  { className: "model-ivory", edition: "05", title: "Ivory Envelope", subtitle: "Nuntă & Botez · Interactiv", subtitleEn: "Wedding & Christening · Interactive", first: "Irina", second: "Marius", slug: "ivory-envelope", eventType: "wedding-christening" },
] as const;

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true" className={down ? "arrow arrow-down" : "arrow"}>→</span>;
}

export function GrandioInvite({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageKey>("premium");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [timeLeft, setTimeLeft] = useState([364, 18, 42, 19]);
  const t = copy[locale];
  const heroFacts = locale === "ro"
    ? [["RO + EN", "invitații bilingve"], ["RSVP", "confirmări live"], ["100%", "optimizat mobil"]]
    : [["RO + EN", "bilingual invites"], ["RSVP", "live confirmations"], ["100%", "mobile optimized"]];
  const ribbonItems = locale === "ro"
    ? ["Design personalizat", "RSVP în timp real", "Invitații bilingve", "Plată securizată"]
    : ["Bespoke design", "Real-time RSVP", "Bilingual invitations", "Secure payment"];

  useEffect(() => {
    const syncLocaleWithPath = () => {
      const pathLocale = window.location.pathname.split("/")[1];
      if (pathLocale === "ro" || pathLocale === "en") {
        setLocale(pathLocale);
      }
    };

    const storedLocale = window.localStorage.getItem("grandio-locale");
    if (window.location.pathname === "/" && (storedLocale === "ro" || storedLocale === "en")) {
      // One-time sync from a browser-only source (localStorage) that can't
      // be read during render; not derivable state, so this is exempt from
      // the "no setState in effect" guideline.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocale(storedLocale);
      window.history.replaceState({}, "", `/${storedLocale}${window.location.hash}`);
    } else {
      syncLocaleWithPath();
    }

    window.addEventListener("popstate", syncLocaleWithPath);
    return () => window.removeEventListener("popstate", syncLocaleWithPath);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("grandio-locale", locale);
  }, [locale]);

  useEffect(() => {
    const target = new Date("2027-08-10T15:00:00+03:00").getTime();
    const update = () => {
      const distance = Math.max(0, target - Date.now());
      setTimeLeft([
        Math.floor(distance / 86400000),
        Math.floor((distance / 3600000) % 24),
        Math.floor((distance / 60000) % 60),
        Math.floor((distance / 1000) % 60),
      ]);
    };
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    if (elements.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const changeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    setMenuOpen(false);
    const nextPath = `/${nextLocale}${window.location.hash}`;
    window.history.pushState({}, "", nextPath);
  };

  const choosePackage = (packageKey: PackageKey) => {
    setSelectedPackage(packageKey);
    setSubmitted(false);
    window.setTimeout(() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }), 40);
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity() || submitting) return;

    const data = new FormData(form);
    setSubmitting(true);
    setSubmitError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          packageKey: selectedPackage,
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
        }),
      });

      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      setSubmitted(true);
      form.reset();
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <a href="#main" className="skip-link">{t.skip}</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="GrandioInvite">
          <span className="brand-mark"><LogoMark size={22} /></span>
          <span className="brand-name">GrandioInvite</span>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {t.nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <div className="language-switch" aria-label="Language">
            <button className={locale === "ro" ? "active" : ""} onClick={() => changeLocale("ro")} aria-pressed={locale === "ro"}>RO</button>
            <span>/</span>
            <button className={locale === "en" ? "active" : ""} onClick={() => changeLocale("en")} aria-pressed={locale === "en"}>EN</button>
          </div>
        </nav>
        <button
          className={menuOpen ? "menu-toggle active" : "menu-toggle"}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t.closeMenu : t.menu}
          aria-expanded={menuOpen}
        >
          <span /><span />
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow reveal delay-1">{t.heroEyebrow}</p>
            <h1 className="display reveal delay-2">
              <span>{t.heroTitleA}</span>
              <em>{t.heroTitleB}</em>
            </h1>
            <p className="hero-body reveal delay-3">{t.heroBody}</p>
            <div className="hero-actions reveal delay-4">
              <a href="#modele" className="button button-dark">{t.explore}<Arrow /></a>
              <a href="#proces" className="text-link">{t.how}<Arrow down /></a>
            </div>
            <div className="hero-proof reveal delay-4">
              {heroFacts.map(([value, label], index) => (
                <div key={value}>
                  <span>0{index + 1}</span>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-art reveal delay-3" aria-label="Digital invitation preview">
            <div className="botanical botanical-one" />
            <div className="botanical botanical-two" />
            <div className="phone-shadow" />
            <div className="phone-frame">
              <div className="phone-speaker" />
              <div className="invitation-screen">
                <span className="invitation-eyebrow">{t.weddingOf}</span>
                <strong>{t.names}</strong>
                <div className="invitation-place">
                  <span>{t.date}</span>
                  <span>{t.place}</span>
                </div>
                <div className="countdown">
                  {timeLeft.map((value, index) => (
                    <div key={t.countdown[index]}>
                      <b>{String(value).padStart(2, "0")}</b>
                      <span>{t.countdown[index]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="wax-seal">GI</div>
          </div>
          <a href="#modele" className="scroll-cue">
            <span>{t.scroll}</span>
            <i />
          </a>
        </section>

        <div className="brand-ribbon" aria-hidden="true">
          <div>
            {[...ribbonItems, ...ribbonItems].map((item, index) => (
              <span key={`${item}-${index}`}>{item}<i>✦</i></span>
            ))}
          </div>
        </div>

        <section className="models-section section" id="modele">
          <div className="section-heading split-heading reveal-on-scroll">
            <div>
              <p className="eyebrow">{t.modelsKicker}</p>
              <h2 className="section-title">{t.modelsTitle}</h2>
            </div>
            <p>{t.modelsBody}</p>
          </div>
          <div className="model-grid">
            {modelCards.map((model, index) => (
              <article className="model-item reveal-on-scroll" key={model.title}>
                <div className="model-phone">
                  <span className="model-phone-island" aria-hidden="true" />
                  <div className={`model-card ${model.className}`}>
                    {model.className === "model-ivory" && (
                      <div className="model-ivory-envelope" aria-hidden="true">
                        <span className="model-ivory-lid">
                          <i>Irina &amp; Marius</i>
                          <small>30 AUGUST 2026</small>
                        </span>
                        <span className="model-ivory-seal" />
                      </div>
                    )}
                    <span className="model-edition">GRANDIO · {model.edition}</span>
                    <div className="model-inner">
                      <span>{"eventType" in model && model.eventType === "wedding-christening"
                        ? (locale === "ro" ? "Vă invităm la nunta și botezul nostru" : "Please join us for our wedding & christening")
                        : (locale === "ro" ? "Vă invităm la nunta noastră" : "Please join us for our wedding")}</span>
                      <strong>{model.first}<i>&</i>{model.second}</strong>
                      <small>12 · 09 · 2027</small>
                    </div>
                    <span className="model-corner">{locale === "en" && "subtitleEn" in model ? model.subtitleEn : model.subtitle}</span>
                  </div>
                </div>
                <div className="model-meta">
                  <div><span>0{index + 1}</span><h3>{model.title}</h3></div>
                  {"slug" in model ? (
                    <a href={`/${locale}/modele/${model.slug}`}>{t.modelDemoCta}<Arrow /></a>
                  ) : (
                    <button onClick={() => choosePackage("standard")}>{t.modelCta}<Arrow /></button>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="collection-note"><span />{t.modelsNote}</p>
        </section>

        <section className="benefits-section section" id="beneficii">
          <div className="section-heading reveal-on-scroll">
            <p className="eyebrow">{t.benefitsKicker}</p>
            <h2 className="section-title wide-title">{t.benefitsTitle}</h2>
          </div>
          <div className="benefit-grid">
            {t.benefits.map(([title, description], index) => (
              <article className="benefit-item reveal-on-scroll" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="includes-wrap">
          <div className="includes-section section">
            <div className="includes-heading reveal-on-scroll">
              <p className="eyebrow">{t.includesKicker}</p>
              <h2>{t.includesTitle}</h2>
            </div>
            <div className="includes-grid">
              {t.includes.map((item) => <div key={item}><span>✓</span><p>{item}</p></div>)}
            </div>
          </div>
        </section>

        <section className="process-section section" id="proces">
          <div className="section-heading split-heading reveal-on-scroll">
            <div>
              <p className="eyebrow">{t.processKicker}</p>
              <h2 className="section-title">{t.processTitle}</h2>
            </div>
          </div>
          <div className="process-grid">
            {t.steps.map(([number, title, description]) => (
              <article className="reveal-on-scroll" key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="pricing-section" id="pachete">
          <div className="section pricing-inner">
            <div className="pricing-heading reveal-on-scroll">
              <p className="eyebrow">{t.pricingKicker}</p>
              <h2>{t.pricingTitle}</h2>
              <p>{t.pricingBody}</p>
            </div>
            <div className="pricing-grid">
              {(Object.keys(t.packages) as PackageKey[]).map((packageKey) => {
                const item = t.packages[packageKey];
                return (
                  <article className={packageKey === "premium" ? "price-card featured reveal-on-scroll" : "price-card reveal-on-scroll"} key={packageKey}>
                    {"badge" in item && <span className="package-badge">{item.badge}</span>}
                    <div className="price-title"><span>Grandio</span><h3>{item.name}</h3></div>
                    <p className="price-note">{item.note}</p>
                    <ul>{item.items.map((feature) => <li key={feature}><span>+</span>{feature}</li>)}</ul>
                    <div className="price-bottom">
                      <div><small>{locale === "ro" ? "Investiție" : "Investment"}</small><strong>{item.price}</strong></div>
                      <button className="button button-light" onClick={() => choosePackage(packageKey)}>{item.cta}<Arrow /></button>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="secure-note"><span>◇</span>{t.secure}</p>
          </div>
        </section>

        <section className="faq-section section" id="intrebari">
          <div className="faq-heading reveal-on-scroll">
            <p className="eyebrow">{t.faqKicker}</p>
            <h2 className="section-title">{t.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {t.faqs.map(([question, answer], index) => (
              <details className="reveal-on-scroll" key={question} open={index === 0}>
                <summary><span>0{index + 1}</span>{question}<i /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="contact-intro reveal-on-scroll">
            <p className="eyebrow">{t.contactKicker}</p>
            <h2 className="section-title">{t.contactTitle}</h2>
            <p>{t.contactBody}</p>
            <div className="contact-links">
              <a href="#contact"><span>◎</span>{t.contactLinks[0]}</a>
              <a href="#contact"><span>◌</span>{t.contactLinks[1]}</a>
              <a href="#intrebari"><span>?</span>{t.contactLinks[2]}</a>
            </div>
          </div>

          <div className="form-shell reveal-on-scroll">
            {submitted ? (
              <div className="form-success" role="status">
                <span>✓</span>
                <h3>{t.form.successTitle}</h3>
                <p>{t.form.successBody}</p>
                <button className="text-link" onClick={() => setSubmitted(false)}>{t.form.again}<Arrow /></button>
              </div>
            ) : (
              <form onSubmit={submitForm}>
                <label className="field field-full">
                  <span>{t.form.package}<small>{t.form.required}</small></span>
                  <select value={selectedPackage} onChange={(event) => setSelectedPackage(event.target.value as PackageKey)} required>
                    {(Object.keys(t.packages) as PackageKey[]).map((key) => <option key={key} value={key}>{t.packages[key].name}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>{t.form.firstName}<small>{t.form.required}</small></span>
                  <input name="firstName" autoComplete="given-name" required />
                </label>
                <label className="field">
                  <span>{t.form.lastName}<small>{t.form.required}</small></span>
                  <input name="lastName" autoComplete="family-name" required />
                </label>
                <label className="field">
                  <span>{t.form.email}<small>{t.form.required}</small></span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label className="field">
                  <span>{t.form.phone}<small>{t.form.required}</small></span>
                  <input name="phone" type="tel" autoComplete="tel" required />
                </label>
                <label className="field field-full">
                  <span>{t.form.message}</span>
                  <textarea name="message" rows={3} placeholder={t.form.placeholder} />
                </label>
                <label className="consent field-full">
                  <input type="checkbox" name="consent" required />
                  <span>{t.form.consent}</span>
                </label>
                {submitError && <p className="form-error field-full" role="alert">{t.form.error}</p>}
                <button className="button button-dark submit-button" type="submit" disabled={submitting} aria-busy={submitting}>
                  {submitting ? t.form.sending : t.form.send}<Arrow />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section">
          <a href="#top" className="brand footer-brand"><span className="brand-mark"><LogoMark size={22} /></span><span className="brand-name">GrandioInvite</span></a>
          <h2>{t.footerTitle}</h2>
          <a href="#pachete" className="button button-light footer-button">{t.footerCta}<Arrow /></a>
          <div className="footer-legal">
            {t.legal.map((item) => <a href="#" key={item}>{item}</a>)}
          </div>
          <div className="payment-row" aria-label="Accepted payments">
            <span className="netopia">NETOPIA <small>Payments</small></span>
            <span className="mastercard"><i /><i /></span>
            <strong>VISA</strong>
          </div>
          <p>{t.rights.replace("2026", String(year))}</p>
        </div>
      </footer>
    </>
  );
}
