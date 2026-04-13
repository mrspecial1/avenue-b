import { WHY_FEATURES } from '../data/index.js';
import styles from './WhyUs.module.css';

export default function WhyUs() {
  return (
    <section id="why" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* ── Left: text + features ── */}
          <div className={styles.left}>
            <p className={`${styles.eyebrow} sr`}>Why Avenue B</p>
            <h2 className={`${styles.title} sr sr-d1`}>
              The Standard Your<br />Project <em>Deserves</em>
            </h2>
            <p className={`${styles.intro} sr sr-d2`}>
              We've built over 240 projects in Austin because homeowners trust us to
              deliver what we promise — on budget, on schedule, and built to last.
            </p>

            <div className={styles.features}>
              {WHY_FEATURES.map((f, i) => (
                <div
                  className={`${styles.feature} sr`}
                  style={{ transitionDelay: `${i * 0.12}s` }}
                  key={f.num}
                >
                  <div className={styles.featureNum}>{f.num}</div>
                  <div>
                    <h3 className={styles.featureTitle}>{f.title}</h3>
                    <p className={styles.featureDesc}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" className={`${styles.cta} sr sr-d4`}>
              Request a Free Estimate
            </a>
          </div>

          {/* ── Right: images ── */}
          <div className={`${styles.right} sr sr-d2`}>
            <img
              className={styles.img1}
              src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=80"
              alt="Construction craftsmanship"
              loading="lazy"
            />
            <img
              className={styles.img2}
              src="https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=700&q=80"
              alt="Interior detail work"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
