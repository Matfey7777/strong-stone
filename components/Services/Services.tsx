import Image from "next/image";
import styles from "./Services.module.css";
import type { SiteContent } from "@/lib/types";
export function Services({ t }: { t: SiteContent }) {
  const s = t.services;
  return (
    <section className={`section ${styles.section}`} id="services">
      <div className="container">
        <div className={styles.intro}>
          <p className="eyebrow">{s[0]}</p>
          <h2 className="sectionTitle">
            {s[1]}
            <br />
            <em>{s[2]}</em>
          </h2>
          <p className="sectionLead">{s[3]}</p>
        </div>
        <div className={styles.grid}>
          {s[4].map((v, i) => (
            <article
              className={`${styles.service} ${i === 0 ? styles.featured : ""}`}
              key={v[0]}
            >
              <div className={styles.photo}>
                <Image
                  src={v[2]}
                  alt={v[3]}
                  fill
                  sizes="(max-width: 760px) 100vw, 45vw"
                />
              </div>
              <div className={styles.details}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{v[0]}</h3>
                  <p>{v[1]}</p>
                </div>
                <b>↗</b>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
