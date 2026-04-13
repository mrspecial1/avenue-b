import { STATS } from '../data/index.js';
import styles from './StatsBar.module.css';

export default function StatsBar() {
  return (
    <div className={styles.bar}>
      {STATS.map((s) => (
        <div className={styles.item} key={s.label}>
          <div className={styles.num}>{s.num}</div>
          <div className={styles.label}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
