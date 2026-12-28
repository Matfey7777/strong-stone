import styles from "./Outcomes.module.css";
import type { SiteContent } from "@/lib/types";
export function Outcomes({ t }: { t: SiteContent }) {
  const o = t.outcomes;
  return (
    <section className={`section ${styles.section}`} id="outcomes">
      <div className="container">
        <div className={styles.top}>
          <p className="eyebrow">{o[0]}</p>
          <h2 className="sectionTitle">
            {o[1]}
            <br />
            <em>{o[2]}</em>
          </h2>
        </div>
        <div className={styles.content}>
          <p className={styles.statement}>{o[3]}</p>
          <div className={styles.points}>
            {o[4].map((p, i) => (
              <div className={styles.point} key={p}>
                <span>0{i + 1}</span>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
