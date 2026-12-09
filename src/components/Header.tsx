import Link from "next/link";
import { locales, localeNames, type Dictionary, type Locale } from "@/lib/i18n";
import styles from "./Header.module.css";

export default function Header({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#booking">
        {dict.skip}
      </a>
      <a className={styles.brand} href="#top" data-nav="welcome" aria-label="Souriz Meknès">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M8 36V18a12 12 0 0 1 24 0v18" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M14 36V20a6 6 0 0 1 12 0v16" fill="none" stroke="currentColor" strokeWidth="2" opacity=".55" />
        </svg>
        <span>SOURIZ MEKNÈS</span>
      </a>
      <nav className={styles.nav} aria-label="Main">
        <a href="#tours" data-nav="tours">
          {dict.nav.tours}
        </a>
        <a href="#why" data-nav="why">
          {dict.nav.why}
        </a>
        <a href="#booking" className={styles.book}>
          {dict.nav.book}
        </a>
      </nav>
      <div className={styles.langs} role="group" aria-label={dict.nav.language}>
        {locales.map((l) => (
          <Link key={l} href={`/${l}`} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined} prefetch={false}>
            {localeNames[l]}
          </Link>
        ))}
      </div>
    </header>
  );
}
