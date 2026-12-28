"use client";

import { FormEvent, useState } from "react";
import styles from "./Contact.module.css";
import type { SiteContent } from "@/lib/types";

export function Contact({ t }: { t: SiteContent }) {
  const [sent, setSent] = useState(false);
  const c = t.contact;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const values = [
      String(formData.get("name") || ""),
      String(formData.get("email") || ""),
      String(formData.get("phone") || ""),
      String(formData.get("type") || ""),
      String(formData.get("message") || ""),
    ];

    const emailLabels: readonly string[] = c[16];
    const emailSubject = encodeURIComponent(`${c[17]} ${values[0]}`);

    const emailBody = encodeURIComponent(
      emailLabels
        .map((label: string, index: number) => `${label}: ${values[index]}`)
        .join("\n"),
    );

    window.location.href = `mailto:strongstone88@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    setSent(true);
  }

  return (
    <section className={`section ${styles.section}`} id="contact">
      <div className="container">
        <div className={styles.heading}>
          <p className="eyebrow">{c[0]}</p>
          <h2 className="sectionTitle">
            {c[1]}
            <br />
            <em>{c[2]}</em>
          </h2>
        </div>
        <div className={styles.content}>
          <div className={styles.details}>
            <p className={styles.intro}>{c[3]}</p>
            <a className={styles.email} href="mailto:strongstone88@gmail.com">
              strongstone88@gmail.com <span>↗</span>
            </a>
            <div className={styles.person}>
              <h3>Eduard Sargsyan</h3>
              <a
                href="https://wa.me/32467842747"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp: +32 467 84 27 47
              </a>
              <a href="tel:+48604419328">Phone: +48 604 419 328</a>
            </div>
            <div className={styles.person}>
              <h3>Yuliia Horlova</h3>
              <a href="tel:+32479034288">Phone: +32 479 03 42 88</a>
              <a
                href="https://wa.me/380504411076"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp / Telegram: +38 050 441 10 76
              </a>
            </div>
            <p className={styles.company}>
              STRONG STONE COMPANY SP. Z O. O. <span>NIP: 9512565069</span>
            </p>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <label>
                {c[4]}
                <input
                  name="name"
                  required
                  placeholder={c[5]}
                  autoComplete="name"
                />
              </label>
              <label>
                {c[6]}
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </label>
            </div>
            <div className={styles.formRow}>
              <label>
                {c[7]}
                <input
                  name="phone"
                  type="tel"
                  placeholder="+32 ..."
                  autoComplete="tel"
                />
              </label>
              <label>
                {c[8]}
                <select name="type" defaultValue="" required>
                  <option value="" disabled>
                    {c[9]}
                  </option>
                  {c[10].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              {c[11]}
              <textarea name="message" rows={4} required placeholder={c[12]} />
            </label>
            <button className={styles.submit} type="submit">
              {c[13]} <span>↗</span>
            </button>
            {sent && (
              <p className={styles.notice} role="status">
                {c[14]}
              </p>
            )}
            <p className={styles.privacy}>{c[15]}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
