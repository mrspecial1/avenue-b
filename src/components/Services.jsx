import { SERVICES } from '../data/index.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <p className={`${styles.eyebrow} sr`}>What We Build</p>
          <h2 className={`${styles.title} sr sr-d1`}>
            Expert Services,<br /><em>Exceptional</em> Results
          </h2>
          <p className={`${styles.sub} sr sr-d2`}>
            Every service we offer is backed by our design-build process —
            seamlessly integrated and accountable from day one.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <div
              className={`${styles.card} sr`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              key={s.num}
            >
              <div className={styles.icon}>{s.icon}</div>
              <span className={styles.num}>{s.num}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
              <a href="#contact" className={styles.cardLink}>Learn more →</a>
            </div>
          ))}

          {/* CTA card */}
          <div className={`${styles.card} ${styles.ctaCard} sr`} style={{ transitionDelay: '0.5s' }}>
            <span className={styles.ctaArrow}>→</span>
            <h3 className={styles.ctaTitle}>Ready to<br /><em>build?</em></h3>
            <p className={styles.ctaDesc}>
              Book a free consultation and get a detailed project estimate within 5 business days.
            </p>
            <a href="#contact" className={styles.ctaBtn}>
              Request a Consultation
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
