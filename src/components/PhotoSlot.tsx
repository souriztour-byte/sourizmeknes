import Image from "next/image";
import styles from "./PhotoSlot.module.css";

/* A photo if one is configured in site.config.ts, otherwise a clearly marked placeholder.
   `children` is an optional drawn fallback shown behind the placeholder label. */
export default function PhotoSlot({
  src,
  alt,
  label,
  tag,
  className,
  priority,
  children,
}: {
  src?: string;
  alt: string;
  label: string;
  tag: string;
  className?: string;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  if (src) {
    return (
      <div className={`${styles.slot} ${className ?? ""}`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 900px) 50vw, 100vw" priority={priority} className={styles.img} />
      </div>
    );
  }
  return (
    <div className={`${styles.slot} ${styles.empty} ${className ?? ""}`} role="img" aria-label={`${tag}: ${label}`}>
      {children}
      <span className={styles.label}>
        <b>{tag}</b> {label}
      </span>
    </div>
  );
}
