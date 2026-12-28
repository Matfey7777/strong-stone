import Image from "next/image";
import styles from "./Projects.module.css";
import type { SiteContent } from "@/lib/types";
export function Projects({ t }: { t: SiteContent }) {
  const p = t.projects;
  return (
    <section className={`section ${styles.section}`} id="projects">
      <div className="container">
        <div className={styles.heading}>
          <p className="eyebrow">{p[0]}</p>
          <h2 className="sectionTitle">
            {p[1]}
            <br />
            <em>{p[2]}</em>
          </h2>
          <p className="sectionLead">{p[3]}</p>
        </div>
        <div className={styles.gallery}>
          {p[4].map((v, i) => (
            <figure
              className={`${styles.figure} ${styles[`item${i + 1}`]}`}
              key={v[2]}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={v[2]}
                  alt={v[3]}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
              </div>
              <figcaption>
                <span>{v[0]}</span>
                <small>{v[1]}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
