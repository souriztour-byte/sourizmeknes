"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { site, whatsappLink } from "@/site.config";
import styles from "./BookingForm.module.css";

/* Quote form: departure, destination, weight -> prefilled WhatsApp message.
   The team confirms the price by hand on WhatsApp. */
export default function BookingForm({ dict }: { dict: Dictionary }) {
  const f = dict.booking.form;
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [weight, setWeight] = useState("");
  const [errors, setErrors] = useState<{ cities?: string; weight?: string }>({});
  const [ready, setReady] = useState(false);

  // Agency cards prefill the destination while no WhatsApp number is configured.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-book-tour]");
      if (el?.dataset.bookTour) setTo(el.dataset.bookTour);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const kg = Number(weight.replace(",", "."));
    const next: typeof errors = {};
    if (!from.trim() || !to.trim()) next.cities = f.cityError;
    if (!Number.isFinite(kg) || kg <= 0) next.weight = f.weightError;
    setErrors(next);
    if (Object.keys(next).length) return;
    const message = f.template.replace("{from}", from.trim()).replace("{to}", to.trim()).replace("{kg}", String(kg));
    const url = whatsappLink(message);
    if (url) window.open(url, "_blank", "noopener");
    setReady(true);
  }

  const canSend = Boolean(site.whatsapp);

  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      <div className={styles.cities}>
        <label>
          <span>{f.from}</span>
          <input name="from" value={from} onChange={(e) => setFrom(e.target.value)} placeholder={f.fromPlaceholder} autoComplete="address-level2" aria-invalid={errors.cities && !from.trim() ? true : undefined} aria-describedby="err-cities" />
        </label>
        <button
          type="button"
          className={styles.swap}
          aria-label={f.swap}
          title={f.swap}
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M7 7h12l-3-3M17 17H5l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <label>
          <span>{f.to}</span>
          <input name="to" value={to} onChange={(e) => setTo(e.target.value)} placeholder={f.toPlaceholder} aria-invalid={errors.cities && !to.trim() ? true : undefined} aria-describedby="err-cities" />
        </label>
      </div>
      <small id="err-cities" className={styles.err}>
        {errors.cities}
      </small>
      <label>
        <span>{f.weight}</span>
        <input name="weight" value={weight} onChange={(e) => setWeight(e.target.value)} inputMode="decimal" placeholder="10" aria-invalid={errors.weight ? true : undefined} aria-describedby="err-weight" />
        <small id="err-weight" className={styles.err}>
          {errors.weight}
        </small>
      </label>
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={!canSend}>
          {f.submit}
        </button>
      </div>
      <p className={styles.status} role="status">
        {!canSend ? dict.booking.notConfigured : ready ? f.ready : ""}
      </p>
    </form>
  );
}
