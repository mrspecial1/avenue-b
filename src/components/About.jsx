import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* ── Images column ── */}
          <div className={`${styles.images} sr`}>
            <img
              className={styles.imgMain}
              src="https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=900&q=80"
              alt="Avenue B Design Build craftsmanship"
              loading="lazy"
            />
            <img
              className={styles.imgAccent}
              src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=700&q=80"
              alt="Interior detail work"
              loading="lazy"
            />
            <div className={styles.badge}>
              <span className={styles.badgeNum}>15+</span>
              <span className={styles.badgeText}>Years of<br />Excellence</span>
            </div>
          </div>

          {/* ── Text column ── */}
          <div className={styles.text}>
            <p className={`${styles.eyebrow} sr`}>About Avenue B</p>
            <h2 className={`${styles.title} sr sr-d1`}>
              Building Austin's Most <em>Beloved</em> Homes
            </h2>
            <p className={`${styles.p} sr sr-d2`}>
              Avenue B Design Build was founded on a straightforward principle: every homeowner
              deserves a builder who communicates honestly, delivers on promises, and treats their
              home with the same care as their own.
            </p>
            <p className={`${styles.p} sr sr-d2`}>
              Based in Austin, Texas, we specialize in custom home construction, full-home
              renovations, and high-end remodeling. Our design-build model puts a single accountable
              team in charge of every phase — eliminating miscommunication and protecting your
              investment.
            </p>

            <ul className={`${styles.checklist} sr sr-d3`}>
              <li>Design-build under one roof — architecture, design &amp; construction unified</li>
              <li>Real-time budget tracking with weekly progress updates</li>
              <li>Licensed, insured &amp; deeply rooted in Austin since 2004</li>
              <li>240+ completed projects across Greater Austin</li>
            </ul>

            <a href="#contact" className={`${styles.cta} sr sr-d4`}>
              Start Your Project
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
