import styles from "./Audience.module.css";
import type { SiteContent } from "@/lib/types";
export function Audience({ t }: { t: SiteContent }) {
  const a = t.audience;
  return (
    <section className={`section ${styles.section}`} id="audience">
      <div className="container">
        <div className={styles.heading}>
          <p className="eyebrow">{a[0]}</p>
          <h2 className="sectionTitle">
            {a[1]}
            <br />
            <em>{a[2]}</em>
          </h2>
        </div>
        <div className={styles.list}>
          {a[3].map((item, i) => (
            <article className={styles.item} key={item[0]}>
              <span className={styles.number}>0{i + 1}</span>
              <h3>{item[0]}</h3>
              <p>{item[1]}</p>
              <span className={styles.arrow}>↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
