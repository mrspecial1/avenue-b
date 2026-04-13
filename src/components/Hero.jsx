import styles from './Hero.module.css';

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>Austin, Texas</p>
        <h1 className={styles.h1}>
          Crafting Custom Homes<br />
          <span className={styles.amp}>&amp;</span> Renovations
        </h1>
        <p className={styles.sub}>
          Where visionary design meets expert craftsmanship. We transform
          your vision into enduring spaces that inspire.
        </p>
        <div className={styles.ctas}>
          <a href="#contact" className={styles.btnPrimary}>
            Request a Consultation&nbsp;&nbsp;→
          </a>
          <a href="#projects" className={styles.btnGhost}>
            View Projects
          </a>
        </div>
      </div>

      <button className={styles.scrollBtn} onClick={scrollToAbout} aria-label="Scroll down">
        ↓
      </button>
    </section>
  );
}
