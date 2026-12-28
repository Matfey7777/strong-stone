import styles from "./Offer.module.css";
import type { SiteContent } from "@/lib/types";
export function Offer({ t }: { t: SiteContent }) {
  const o = t.offer;
  return (
    <section className={styles.offer}>
      <div className={styles.inner}>
        <div>
          <p className="eyebrow">{o[0]}</p>
          <h2>
            {o[1]}
            <br />
            <em>{o[2]}</em>
          </h2>
          <p className={styles.lead}>{o[3]}</p>
          <a className={styles.button} href="#contact">
            {o[4]} <span>↗</span>
          </a>
        </div>
        <div className={styles.benefits}>
          {o[5].map((v, i) => (
            <div className={styles.benefit} key={v}>
              <span>0{i + 1}</span>
              <p>{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
