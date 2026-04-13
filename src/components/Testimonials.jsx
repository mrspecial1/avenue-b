import { TESTIMONIALS } from '../data/index.js';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <p className={`${styles.eyebrow} sr`}>Client Stories</p>
          <h2 className={`${styles.title} sr sr-d1`}>
            What Austin Homeowners<br /><em>Say About Us</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <div
              className={`${styles.card} sr`}
              style={{ transitionDelay: `${i * 0.15}s` }}
              key={t.name}
            >
              <span className={styles.quote}>&ldquo;</span>
              <div className={styles.stars}>{'★'.repeat(t.stars)}</div>
              <p className={styles.text}>{t.text}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initial}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
