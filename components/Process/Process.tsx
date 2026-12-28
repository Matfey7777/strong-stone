import styles from "./Process.module.css";
import type { SiteContent } from "@/lib/types";
export function Process({ t }: { t: SiteContent }) {
  const p = t.process;
  return (
    <section className={`section ${styles.section}`} id="process">
      <div className="container">
        <div className={styles.heading}>
          <p className="eyebrow">{p[0]}</p>
          <h2 className="sectionTitle">
            {p[1]}
            <br />
            <em>{p[2]}</em>
          </h2>
        </div>
        <div className={styles.steps}>
          {p[3].map((v, i) => (
            <article className={styles.step} key={v[0]}>
              <span className={styles.number}>0{i + 1}</span>
              <div>
                <h3>{v[0]}</h3>
                <p>{v[1]}</p>
              </div>
              <span className={styles.mark}>↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
