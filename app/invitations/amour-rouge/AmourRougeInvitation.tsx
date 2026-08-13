"use client";

import type { CSSProperties, FormEvent } from "react";
import { useEffect, useState } from "react";
import { amourRougeInvitation, type AmourLocale } from "./config";
import { LogoMark } from "../../Logo";
import "./amour-rouge.css";

// Keep the original Canva artwork visible through the complete “INFORMAȚII”
// block, then hand off to the functional RSVP rendered below it. The source
// export is 24,000 px tall; the RSVP artwork begins immediately after this
// crop, so extending the stage any further would duplicate the form.
const DESIGN_HEIGHT = 19_050;

export function AmourRougeInvitation({ initialLocale }: { initialLocale: AmourLocale }) {
  const data = amourRougeInvitation;
  const [locale, setLocale] = useState<AmourLocale>(initialLocale);
  const [submitted, setSubmitted] = useState(false);
  const [accompanied, setAccompanied] = useState(false);
  const [timeLeft, setTimeLeft] = useState([0, 0, 0, 0]);
  const [eventHasPassed, setEventHasPassed] = useState(false);
  const t = data.copy[locale];

  useEffect(() => {
    const eventTime = new Date(data.eventDate).getTime();
    const updateTimer = () => {
      const difference = eventTime - Date.now();
      const distance = Math.abs(difference);
      setEventHasPassed(difference < 0);
      setTimeLeft([
        Math.floor(distance / 86_400_000),
        Math.floor((distance / 3_600_000) % 24),
        Math.floor((distance / 60_000) % 60),
        Math.floor((distance / 1_000) % 60),
      ]);
    };

    updateTimer();
    const interval = window.setInterval(updateTimer, 1_000);
    return () => window.clearInterval(interval);
  }, [data.eventDate]);

  const theme = {
    "--ar-wine": data.theme.wine,
    "--ar-wine-deep": data.theme.wineDeep,
    "--ar-blush": data.theme.blush,
    "--ar-ivory": data.theme.ivory,
    "--ar-paper": data.theme.paper,
    "--ar-ink": data.theme.ink,
    "--ar-muted": data.theme.muted,
    "--ar-design-ratio": `4269 / ${DESIGN_HEIGHT}`,
  } as CSSProperties;

  const changeLocale = (nextLocale: AmourLocale) => {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    window.history.pushState({}, "", `/${nextLocale}/modele/${data.slug}`);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setSubmitted(true);
  };

  return (
    <main className="ar-exact-page" style={theme}>
      <nav className="ar-exact-toolbar" aria-label={locale === "ro" ? "Navigarea invitației" : "Invitation navigation"}>
        <a href={`/${locale}#modele`}>← {t.back}</a>
        <span className="ar-toolbar-brand"><LogoMark size={17} /> GrandioInvite · Amour Rouge</span>
        <button type="button" onClick={() => changeLocale(locale === "ro" ? "en" : "ro")}>
          {t.language}
        </button>
      </nav>

      <section className="ar-canva-stage" aria-label={locale === "ro" ? "Invitația Cristinei și a lui Mihai-Daniel" : "Cristina and Mihai-Daniel’s invitation"}>
        <img
          className="ar-canva-design"
          src={data.assets.fullDesign}
          alt={locale === "ro" ? "Designul original Canva al invitației Cristina și Mihai-Daniel" : "Original Canva design for Cristina and Mihai-Daniel’s invitation"}
        />

        <div className="ar-date-overlay" aria-label={t.date}>{t.date}</div>

        <div className="ar-timer-overlay" aria-label={eventHasPassed ? t.countdownElapsed : t.countdownUpcoming}>
          <h2>{eventHasPassed ? t.countdownElapsed : t.countdownUpcoming}</h2>
          <div className="ar-exact-countdown" aria-live="off">
            {timeLeft.map((value, index) => (
              <div key={t.countdownLabels[index]}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{t.countdownLabels[index]}</span>
              </div>
            ))}
          </div>
        </div>

        <a className="ar-hotspot ar-hotspot-church" href={data.maps.church} target="_blank" rel="noreferrer">
          {t.viewLocation}: {t.locations[0].name}
        </a>
        <a className="ar-hotspot ar-hotspot-reception" href={data.maps.reception} target="_blank" rel="noreferrer">
          {t.viewLocation}: {t.locations[1].name}
        </a>

      </section>

      <section className="ar-functional-rsvp">
        <div className="ar-rsvp-copy">
          <h1>{t.rsvpTitle}</h1>
          <em>{t.rsvpAccent}</em>
          <p>{t.rsvpBody}</p>
        </div>

        <div className="ar-form-card">
          {submitted ? (
            <div className="ar-success" role="status">
              <span aria-hidden="true">✓</span>
              <p>{t.form.success}</p>
              <button type="button" onClick={() => setSubmitted(false)}>
                {locale === "ro" ? "Trimite un alt răspuns" : "Send another reply"}
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <fieldset>
                <legend>{t.form.attendance}</legend>
                <div className="ar-choice-row">
                  <label><input type="radio" name="attendance" value="yes" defaultChecked /><span>{t.form.attendanceOptions[0]}</span></label>
                  <label><input type="radio" name="attendance" value="no" /><span>{t.form.attendanceOptions[1]}</span></label>
                </div>
              </fieldset>

              <label className="ar-line-field">
                <span>{t.form.name}</span>
                <input name="name" autoComplete="name" required />
              </label>

              <fieldset>
                <legend>{t.form.accompanied}</legend>
                <div className="ar-choice-row ar-choice-compact">
                  <label><input type="radio" name="accompanied" value="yes" checked={accompanied} onChange={() => setAccompanied(true)} /><span>{t.form.yes}</span></label>
                  <label><input type="radio" name="accompanied" value="no" checked={!accompanied} onChange={() => setAccompanied(false)} /><span>{t.form.no}</span></label>
                </div>
              </fieldset>

              {accompanied && (
                <label className="ar-line-field">
                  <span>{t.form.partner}</span>
                  <input name="partner" autoComplete="off" required />
                </label>
              )}

              <label className="ar-line-field ar-select-field">
                <span>{t.form.children}</span>
                <select name="children" defaultValue="no"><option value="no">{t.form.no}</option><option value="yes">{t.form.yes}</option></select>
              </label>

              <label className="ar-line-field">
                <span>{t.form.message}</span>
                <textarea name="message" rows={3} />
              </label>

              <button className="ar-submit" type="submit">{t.form.send}</button>
            </form>
          )}
        </div>

        <div className="ar-help-exact">
          <h2>{t.help}</h2>
          <em>{t.helpAccent}</em>
          <p>{t.contactLead}</p>
          <div>
            <a href="tel:+40700000001">{t.contacts[0]}</a>
            <a href="tel:+40700000002">{t.contacts[1]}</a>
          </div>
        </div>
      </section>

      <footer className="ar-exact-footer">
        <strong>{t.footer}</strong>
      </footer>
    </main>
  );
}
