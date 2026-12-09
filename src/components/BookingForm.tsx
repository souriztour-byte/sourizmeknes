"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { site, whatsappLink } from "@/site.config";
import styles from "./BookingForm.module.css";

export default function BookingForm({ dict }: { dict: Dictionary }) {
  const f = dict.booking.form;
  const [tour, setTour] = useState("");
  const [errors, setErrors] = useState<{ name?: string; people?: string }>({});
  const [ready, setReady] = useState(false);

  // "Book on WhatsApp" buttons fall back to this form while no number is configured.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-book-tour]");
      if (el?.dataset.bookTour) setTour(el.dataset.bookTour);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function buildMessage(data: FormData): string | null {
    const name = String(data.get("name") ?? "").trim();
    const people = Number(data.get("people"));
    const next: typeof errors = {};
    if (!name) next.name = f.required;
    if (!Number.isFinite(people) || people < 1) next.people = f.peopleError;
    setErrors(next);
    if (Object.keys(next).length) return null;
    const tourName = dict.tours.items.find((t) => t.id === data.get("tour"))?.name ?? f.anyTour;
    const date = String(data.get("date") ?? "");
    const msg = String(data.get("message") ?? "").trim();
    return [
      f.intro,
      `${f.name}: ${name}`,
      `${f.tour}: ${tourName}`,
      date ? `${f.date}: ${date}` : "",
      `${f.people}: ${people}`,
      msg ? `${f.message} ${msg}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function send(e: React.FormEvent<HTMLFormElement>, channel: "whatsapp" | "email") {
    e.preventDefault();
    const message = buildMessage(new FormData(e.currentTarget));
    if (!message) return;
    if (channel === "whatsapp") {
      const url = whatsappLink(message);
      if (url) window.open(url, "_blank", "noopener");
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Sourizmeknes")}&body=${encodeURIComponent(message)}`;
    }
    setReady(true);
  }

  const canSend = Boolean(site.whatsapp || site.email);

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={(e) => send(e, site.whatsapp ? "whatsapp" : "email")}
    >
      <label>
        <span>{f.name}</span>
        <input name="name" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby="err-name" />
        <small id="err-name" className={styles.err}>
          {errors.name}
        </small>
      </label>
      <label>
        <span>{f.tour}</span>
        <select name="tour" value={tour} onChange={(e) => setTour(e.target.value)}>
          <option value="">{f.anyTour}</option>
          {dict.tours.items.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.row}>
        <label>
          <span>{f.date}</span>
          <input type="date" name="date" />
        </label>
        <label>
          <span>{f.people}</span>
          <input type="number" name="people" min={1} defaultValue={2} inputMode="numeric" aria-invalid={errors.people ? true : undefined} aria-describedby="err-people" />
          <small id="err-people" className={styles.err}>
            {errors.people}
          </small>
        </label>
      </div>
      <label>
        <span>{f.message}</span>
        <textarea name="message" rows={3} />
      </label>
      <div className={styles.actions}>
        {site.whatsapp || !site.email ? (
          <button type="submit" className={styles.submit} disabled={!canSend}>
            {f.submitWhatsapp}
          </button>
        ) : null}
        {site.email ? (
          <button
            type="button"
            className={site.whatsapp ? styles.secondary : styles.submit}
            onClick={(e) => {
              const form = e.currentTarget.form;
              if (!form) return;
              const message = buildMessage(new FormData(form));
              if (!message) return;
              window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Sourizmeknes")}&body=${encodeURIComponent(message)}`;
              setReady(true);
            }}
          >
            {f.submitEmail}
          </button>
        ) : null}
      </div>
      <p className={styles.status} role="status">
        {!canSend ? dict.booking.notConfigured : ready ? f.ready : ""}
      </p>
    </form>
  );
}
