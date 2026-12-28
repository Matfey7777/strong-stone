import styles from "./Footer.module.css";
import type { SiteContent } from "@/lib/types";
export function Footer({ t }: { t: SiteContent }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <a className={styles.brand} href="#top">
          <span className={styles.mark}>S</span>
          <span>
            STRONG STONE<small>COMPANY</small>
          </span>
        </a>
        <p>
          {t.footer[0]}
          <br />
          {t.footer[1]}
        </p>
        <a className={styles.back} href="#top">
          {t.footer[2]} ↑
        </a>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} STRONG STONE COMPANY</span>
        <span>STRONG STONE COMPANY SP. Z O. O. · NIP 9512565069</span>
        <a href="mailto:strongstone88@gmail.com">strongstone88@gmail.com</a>
      </div>
    </footer>
  );
}
