"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { LogoMark } from "../../Logo";
import "./ivory-envelope.css";

type Locale = "ro" | "en";
type Scene = "sealed" | "opening" | "open" | "extracting" | "invitation" | "details";

const copy = {
  ro: {
    open: "Deschide",
    back: "Înapoi la modele",
    seeDetails: "Vezi detalii",
    formAndDetails: "Formular și detalii",
    invitationLabel: "Invitația Irinei și a lui Marius",
    formTitle: "Formular confirmări",
    answer: "Vei/veți fi alături de noi?",
    choose: "Alege un răspuns din cele de mai jos!",
    yes: "Da, vom fi alături de voi",
    no: "Din păcate, nu putem ajunge",
    name: "Nume și prenume",
    partner: "Nume și prenume partener",
    children: "Vei veni cu copilul/copiii?",
    message: "Vrei să ne transmiți ceva?",
    send: "Trimite confirmare",
    success: "Mulțumim! Confirmarea a fost înregistrată în această demonstrație.",
    detailsHeading: "Detaliile evenimentului",
    church: "Cununia religioasă și botezul vor avea loc la Biserica Sf. Mare Mucenic Mercurie, Str. Constantin Brâncuși nr. 11",
    churchTime: "Începând cu ora 13:00",
    party: "Petrecerea va avea loc la Empire Events, Str. Popa Lazăr nr. 5–25, București",
    partyTime: "Începând cu ora 17:30",
    waze: "Vezi locația cu ajutorul Waze",
    maps: "Vezi locația cu ajutorul Hărți",
  },
  en: {
    open: "Open",
    back: "Back to designs",
    seeDetails: "See details",
    formAndDetails: "RSVP and details",
    invitationLabel: "Irina and Marius’s invitation",
    formTitle: "RSVP form",
    answer: "Will you join us?",
    choose: "Choose an answer below",
    yes: "Yes, we will be there",
    no: "Unfortunately, we cannot attend",
    name: "Full name",
    partner: "Partner’s full name",
    children: "Will your child/children attend?",
    message: "Would you like to tell us something?",
    send: "Send RSVP",
    success: "Thank you! Your RSVP has been recorded in this demonstration.",
    detailsHeading: "Event details",
    church: "The religious ceremony and christening will take place at St. Mercurius Church, 11 Constantin Brâncuși Street",
    churchTime: "Starting at 1:00 PM",
    party: "The reception will take place at Empire Events, 5–25 Popa Lazăr Street, Bucharest",
    partyTime: "Starting at 5:30 PM",
    waze: "See the location with Waze",
    maps: "See the location with Maps",
  },
} as const;

const locations = {
  church: {
    waze: "https://waze.com/ul/hsxfsg244s",
    maps: "https://www.google.com/maps/place/Biserica+Sf%C3%A2ntul+Mare+Mucenic+Mercurie/@44.4293694,26.1604647,17z/data=!3m1!4b1!4m6!3m5!1s0x40b1feb611d9abe1:0x657a398f82263806!8m2!3d44.4293694!4d26.1604647!16s%2Fg%2F119w4snth",
  },
  party: {
    waze: "https://waze.com/ul/hsxfsfek29",
    maps: "https://www.google.com/maps/place/Empire+Events/@44.4467777,26.1317607,17z/data=!3m1!4b1!4m6!3m5!1s0x40b1f8d18bd8a8e7:0x626f627e35ae565!8m2!3d44.4467777!4d26.1317607!16s%2Fg%2F11cmrxyjyf",
  },
} as const;

export function IvoryEnvelopeInvitation({ initialLocale }: { initialLocale: Locale }) {
  const [scene, setScene] = useState<Scene>("sealed");
  const [submitted, setSubmitted] = useState(false);
  const t = copy[initialLocale];

  useEffect(() => {
    const criticalAssets = [
      "/invitations/ivory-envelope/envelope-front.png",
      "/invitations/ivory-envelope/envelope-flap.png",
      "/invitations/ivory-envelope/wax-seal.png",
      "/invitations/ivory-envelope/invitation-card.png",
      "/invitations/ivory-envelope/tap-icon.png",
    ];

    criticalAssets.forEach((src) => {
      const image = new Image();
      image.src = src;
      void image.decode().catch(() => undefined);
    });
  }, []);

  useEffect(() => {
    if (scene === "opening") {
      const timer = window.setTimeout(() => setScene("open"), 2_240);
      return () => window.clearTimeout(timer);
    }
    if (scene === "extracting") {
      const timer = window.setTimeout(() => setScene("invitation"), 1_000);
      return () => window.clearTimeout(timer);
    }
  }, [scene]);

  const goTo = (nextScene: Scene) => {
    setScene(nextScene);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setSubmitted(true);
  };

  return (
    <main className={`ie-page ie-scene-${scene}`}>
      <section
        className={`ie-frame ie-sealed-frame is-${scene}`}
        aria-label={t.invitationLabel}
        aria-hidden={scene === "details"}
      >
        {scene === "sealed" && (
          <a className="ie-demo-back" href={`/${initialLocale}#modele`}>← {t.back}</a>
        )}
        <img className="ie-opening-card" src="/invitations/ivory-envelope/invitation-card.png" alt={t.invitationLabel} loading="eager" fetchPriority="high" />
        <img className="ie-sealed-base" src="/invitations/ivory-envelope/envelope-front.png" alt="" loading="eager" fetchPriority="high" />
        <img className="ie-sealed-flap" src="/invitations/ivory-envelope/envelope-flap.png" alt="" loading="eager" fetchPriority="high" />
        <div className="ie-envelope-lid-group" aria-hidden="true">
          <div className="ie-envelope-lid-plane">
            <div className="ie-envelope-monogram">
              <strong>Irina &amp; Marius</strong>
              <span>30 AUGUST 2026</span>
            </div>
          </div>
          <img className="ie-sealed-wax" src="/invitations/ivory-envelope/wax-seal.png" alt="" loading="eager" fetchPriority="high" />
        </div>
        <button
          className="ie-full-frame-action"
          type="button"
          onClick={() => scene === "sealed" ? setScene("opening") : scene === "open" ? setScene("extracting") : scene === "invitation" ? goTo("details") : undefined}
          aria-label={scene === "sealed" || scene === "opening" ? t.open : scene === "invitation" ? t.formAndDetails : t.seeDetails}
          disabled={scene === "opening" || scene === "extracting" || scene === "details"}
        >
          <span className={`ie-action-caption ${scene === "sealed" || scene === "opening" ? "ie-open-caption" : scene === "invitation" ? "ie-form-caption" : "ie-details-caption"}`}>
            <img src="/invitations/ivory-envelope/tap-icon.png" alt="" loading="eager" />
            <b>{scene === "sealed" || scene === "opening" ? t.open : scene === "invitation" ? t.formAndDetails : t.seeDetails}</b>
          </span>
        </button>
        <div className="ie-card-contact-mask" aria-label={initialLocale === "ro" ? "Numere demonstrative" : "Demo phone numbers"}>
          <span>IRINA&nbsp;&nbsp;0700 000 001</span>
          <span>MARIUS&nbsp;&nbsp;0700 000 002</span>
        </div>
      </section>

        <section className={`ie-details-page ${scene === "details" ? "is-active" : ""}`} aria-label={t.formTitle} aria-hidden={scene !== "details"}>
          <button className="ie-details-replay" type="button" onClick={() => goTo("sealed")} aria-label={t.open} />

          <div className="ie-rsvp-card">
            <div className="ie-rsvp-copy">
              <h1>{t.formTitle}</h1>
              <h2>IRINA MARIUS <i>&amp; baby</i><br />TUDOR-MIHAI</h2>
            </div>

            {submitted ? (
              <div className="ie-reference-success" role="status">{t.success}</div>
            ) : (
              <form className="ie-reference-form" onSubmit={submit}>
                <label>
                  <span>{t.answer}</span>
                  <select name="attendance" defaultValue="" required>
                    <option value="" disabled>{t.choose}</option>
                    <option value="yes">{t.yes}</option>
                    <option value="no">{t.no}</option>
                  </select>
                </label>
                <div className="ie-name-row">
                  <input name="name" aria-label={t.name} placeholder={t.name} required />
                  <input name="partner" aria-label={t.partner} placeholder={t.partner} />
                </div>
                <input name="children" aria-label={t.children} placeholder={t.children} />
                <textarea name="message" aria-label={t.message} placeholder={t.message} rows={1} />
                <button type="submit">{t.send}</button>
              </form>
            )}
          </div>

          <div className="ie-locations-card">
            <div className="ie-locations-heading">
              <LogoMark size={24} tone="#9c884f" />
              <h1>{t.detailsHeading}</h1>
            </div>
            <div className="ie-locations">
              <article>
                <h2>{t.church}</h2>
                <h3>{t.churchTime}</h3>
                <div className="ie-location-buttons">
                  <a href={locations.church.waze} target="_blank" rel="noreferrer"><span className="ie-pin" />{t.waze}</a>
                  <a href={locations.church.maps} target="_blank" rel="noreferrer"><span className="ie-pin" />{t.maps}</a>
                </div>
              </article>
              <article>
                <h2>{t.party}</h2>
                <h3>{t.partyTime}</h3>
                <div className="ie-location-buttons">
                  <a href={locations.party.waze} target="_blank" rel="noreferrer"><span className="ie-pin" />{t.waze}</a>
                  <a href={locations.party.maps} target="_blank" rel="noreferrer"><span className="ie-pin" />{t.maps}</a>
                </div>
              </article>
            </div>
          </div>
        </section>
    </main>
  );
}
