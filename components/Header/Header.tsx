"use client";
import { useState } from "react";
import type { Locale } from "@/lib/content";
import styles from "./Header.module.css";
export function Header({
  locale,
  t,
}: {
  locale: Locale;
  t: (typeof import("@/lib/content").content)[Locale];
}) {
  const [open, setOpen] = useState(false);
  const ids = ["audience", "services", "outcomes", "projects"];
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Strong Stone Company">
        <span className={styles.symbol}>
          S<span>S</span>
        </span>
        <span className={styles.brandName}>
          STRONG STONE<small>COMPANY</small>
        </span>
      </a>
      <nav
        className={`${styles.nav} ${open ? styles.navOpen : ""}`}
        aria-label="Main navigation"
      >
        {t.nav.slice(0, 4).map((label, i) => (
          <a key={ids[i]} href={`#${ids[i]}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        <label className={styles.language}>
          <span className={styles.srOnly}>Language</span>
          <select
            value={locale}
            onChange={(e) => window.location.assign(`/${e.target.value}`)}
            aria-label="Select language"
          >
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="nl">NL</option>
          </select>
        </label>
        <a className={styles.contactLink} href="#contact">
          {t.nav[4]} <span>↗</span>
        </a>
      </div>
      <button
        className={styles.menuButton}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
    </header>
  );
}
