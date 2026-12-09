"use client";

import { useEffect, useRef } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site, whatsappLink } from "@/site.config";
import Jeep from "./art/Jeep";
import Gate from "./art/Gate";
import Medina from "./art/Medina";
import Volubilis from "./art/Volubilis";
import { Hills, RoadPath } from "./art/Road";
import PhotoSlot from "./PhotoSlot";
import BookingForm from "./BookingForm";
import { setupStory } from "@/lib/storyMotion";
import "lenis/dist/lenis.css";
import styles from "./Story.module.css";

export default function Story({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const rtl = lang === "ar";

  useEffect(() => {
    if (!root.current) return;
    return setupStory(root.current, rtl);
  }, [rtl]);

  return (
    <div ref={root} className={styles.root}>
      <main id="top" className={styles.story}>
        <div className={styles.stage} data-stage>
          {/* colour layers behind the scenes (stage mode only) */}
          <div className={`${styles.bg} ${styles.bgNight}`} data-bg="night" aria-hidden="true" />

          {/* 1. Welcome */}
          <section className={`${styles.layer} ${styles.welcome}`} data-scene="welcome" data-stop={dict.stops[0]} aria-labelledby="welcome-title">
            <p className={styles.label} data-hero-label>
              {dict.hero.label}
            </p>
            <div className={styles.heroText} data-hero-text>
              <h1 id="welcome-title" className={styles.headline}>
                {dict.hero.lines.map((line) => (
                  <span className={styles.line} key={line}>
                    <span data-line>{line}</span>
                  </span>
                ))}
              </h1>
              <p className={styles.heroSub}>{dict.hero.sub}</p>
              <span className={styles.scrollHint} aria-hidden="true">
                {dict.hero.scroll}
                <svg viewBox="0 0 16 24">
                  <path d="M8 2v18M2 14l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
            </div>
            <div className={styles.gateWrap} data-gate>
              <Gate className={styles.gate} />
              <Jeep className={`${styles.sceneJeep} ${styles.jeepAtGate}`} />
            </div>
          </section>

          {/* 2. Through the medina */}
          <section className={`${styles.layer} ${styles.medina}`} data-scene="medina" data-stop={dict.stops[1]} aria-label={dict.stops[1]}>
            <div className={styles.watermarkRow} aria-hidden="true">
              <span className={styles.watermark} data-watermark>
                {dict.medina.watermark}
              </span>
            </div>
            <p className={styles.medinaLine} data-medina-line>
              {dict.medina.line}
            </p>
            <div className={styles.medinaArt} data-medina-art>
              <Medina className={styles.medinaSvg} />
            </div>
          </section>

          {/* 3. Tours */}
          <section id="tours" className={`${styles.layer} ${styles.tours}`} data-scene="tours" data-stop={dict.stops[2]} aria-labelledby="tours-title">
            <div className={styles.topRoad} data-top-road aria-hidden="true" />
            <div className={styles.toursInner}>
              <h2 id="tours-title" className={styles.toursTitle} data-tours-head>
                {dict.tours.heading}
              </h2>
              <ul className={styles.cards}>
                {dict.tours.items.map((tour) => {
                  const wa = whatsappLink(dict.waTour.replace("{tour}", tour.name));
                  return (
                    <li key={tour.id} className={styles.card} data-card>
                      <PhotoSlot
                        src={site.images.tours[tour.id]}
                        alt={tour.name}
                        label={tour.name}
                        tag={dict.photoPlaceholder}
                        className={styles.cardPhoto}
                      />
                      <div className={styles.cardBody}>
                        <h3>{tour.name}</h3>
                        <p className={styles.meta}>
                          <span>{tour.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {dict.tours.from} <b>{tour.price}</b>
                          </span>
                          <span className={styles.tag}>{dict.placeholder}</span>
                        </p>
                        <a
                          className={styles.cardBtn}
                          href={wa ?? "#booking"}
                          data-book-tour={tour.id}
                          {...(wa ? { target: "_blank", rel: "noopener" } : {})}
                        >
                          <WhatsAppIcon />
                          {dict.tours.book}
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* 4. The road */}
          <section className={`${styles.layer} ${styles.road}`} data-scene="road" data-stop={dict.stops[3]} aria-labelledby="road-title">
            <div className={styles.hillsFar} data-hills-far>
              <Hills layer="far" className={styles.fill} />
            </div>
            <div className={styles.hillsNear} data-hills-near>
              <Hills layer="near" className={styles.fill} />
            </div>
            <div className={styles.roadWrap} data-road>
              <RoadPath className={styles.fill} />
            </div>
            <Jeep className={`${styles.sceneJeep} ${styles.jeepOnRoad}`} />
            <div className={styles.roadCaption} data-road-caption>
              <h2 id="road-title">{dict.road.caption}</h2>
              <p>{dict.road.sub}</p>
            </div>
          </section>

          {/* 6. Arrival (sits under the Why-us panels in the stage) */}
          <section className={`${styles.layer} ${styles.arrival}`} data-scene="arrival" data-stop={dict.stops[5]} aria-labelledby="arrival-title">
            <div className={styles.arrivalMedia} data-arrival-media>
              <PhotoSlot
                src={site.images.volubilis}
                alt={dict.arrival.photoLabel}
                label={dict.arrival.photoLabel}
                tag={dict.photoPlaceholder}
                className={styles.fill}
              >
                <Volubilis />
              </PhotoSlot>
            </div>
            <div className={styles.arrivalText} data-arrival-text>
              <p className={styles.kicker}>{dict.arrival.kicker}</p>
              <h2 id="arrival-title">{dict.arrival.title}</h2>
            </div>
            <ul className={styles.promises}>
              {dict.arrival.promises.map((p) => (
                <li key={p} data-promise>
                  {p}
                </li>
              ))}
            </ul>
            <Jeep className={`${styles.sceneJeep} ${styles.jeepParked}`} />
          </section>

          {/* 5. Why us */}
          <section id="why" className={`${styles.layer} ${styles.why}`} data-scene="why" data-stop={dict.stops[4]} aria-label={dict.nav.why}>
            <div className={`${styles.panel} ${styles.panelStart}`} data-panel="start">
              <div className={styles.panelInner}>
                <span className={styles.tagLight} data-reveal>
                  {dict.placeholder}
                </span>
                <h2 data-reveal>{dict.why.left.title}</h2>
                <p data-reveal>{dict.why.left.text}</p>
              </div>
            </div>
            <div className={`${styles.panel} ${styles.panelEnd}`} data-panel="end">
              <div className={styles.panelInner}>
                <span className={styles.tagLight} data-reveal>
                  {dict.placeholder}
                </span>
                <h2 data-reveal>{dict.why.right.title}</h2>
                <p data-reveal>{dict.why.right.text}</p>
              </div>
            </div>
          </section>

          {/* The guide: one 4x4 that travels through every scene (stage mode) */}
          <div className={styles.guide} data-guide aria-hidden="true">
            <div className={styles.guideFlip} data-guide-flip>
              <Jeep className={styles.guideSvg} />
            </div>
          </div>
        </div>
      </main>

      <section id="booking" className={styles.booking} data-scene="booking" data-stop={dict.stops[6]} aria-labelledby="booking-title">
        <div className={styles.bookingInner}>
          <div className={styles.bookingIntro}>
            <h2 id="booking-title">{dict.booking.title}</h2>
            <p>{dict.booking.sub}</p>
            <div className={styles.contactBtns}>
              {site.whatsapp ? (
                <a className={styles.btnPrimary} href={whatsappLink(dict.booking.form.intro) ?? "#"} target="_blank" rel="noopener">
                  <WhatsAppIcon />
                  {dict.booking.whatsapp}
                </a>
              ) : null}
              {site.email ? (
                <a className={styles.btnGhost} href={`mailto:${site.email}`}>
                  {dict.booking.email}
                </a>
              ) : null}
              {!site.whatsapp && !site.email ? <p className={styles.note}>{dict.booking.notConfigured}</p> : null}
            </div>
            <Jeep className={styles.bookingJeep} />
          </div>
          <BookingForm dict={dict} />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerRow}>
          <span>
            © Sourizmeknes · {dict.footer.rights}
          </span>
          <span>{dict.footer.place}</span>
        </div>
        <p className={styles.wordmark} aria-hidden="true">
          SOURIZMEKNES
        </p>
      </footer>

      {/* Phone trip bar: the 4x4 keeps driving along the bottom */}
      <div className={styles.tripbar} data-tripbar aria-hidden="true">
        <span className={styles.tripLabel} data-trip-label>
          {dict.stops[0]}
        </span>
        <span className={styles.tripTrack} data-trip-track>
          <span className={styles.tripJeep} data-trip-jeep>
            <span data-trip-flip>
              <Jeep />
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}
