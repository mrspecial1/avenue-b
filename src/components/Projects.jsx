import { PROJECTS } from '../data/index.js';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>

        <div className={styles.header}>
          <p className={`${styles.eyebrow} sr`}>Our Work</p>
          <h2 className={`${styles.title} sr sr-d1`}>
            Featured <em>Projects</em>
          </h2>
          <p className={`${styles.sub} sr sr-d2`}>
            A selection of homes and renovations we're proud to have built
            for Austin families and property owners.
          </p>
        </div>

        <div className={`${styles.grid} sr sr-d1`}>
          {PROJECTS.map((p) => (
            <div className={styles.proj} key={p.title}>
              <img src={p.img} alt={p.title} loading="lazy" />
              <div className={styles.overlay}>
                <div className={styles.info}>
                  <span className={styles.cat}>{p.cat}</span>
                  <h3 className={styles.projTitle}>{p.title}</h3>
                  <p className={styles.desc}>{p.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.cta} sr`}>
          <a href="#contact" className={styles.ctaBtn}>
            Discuss Your Project
          </a>
        </div>

      </div>
    </section>
  );
}
