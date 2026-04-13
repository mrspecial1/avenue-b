import styles from './Footer.module.css';

const FOOTER_SERVICES = [
  { label: 'Custom Homes',       href: '#services' },
  { label: 'Home Remodeling',    href: '#services' },
  { label: 'Kitchen Renovation', href: '#services' },
  { label: 'Bathroom Renovation',href: '#services' },
  { label: 'Design-Build',       href: '#services' },
];

const FOOTER_COMPANY = [
  { label: 'About Us',      href: '#about' },
  { label: 'Projects',      href: '#projects' },
  { label: 'Why Choose Us', href: '#why' },
  { label: 'Contact',       href: '#contact' },
];

const FOOTER_CONTACT = [
  '824 W 10th St STE 100',
  'Austin, TX 78701',
  '(512) 910-9656',
  'Mon–Fri, 8am–6pm CT',
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <span className={styles.logoName}>Avenue B</span>
            <span className={styles.logoSub}>Design Build</span>
            <p className={styles.tagline}>
              Crafting custom homes and renovations<br />in Austin, Texas since 2004.
            </p>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h4>Services</h4>
            <ul>
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}><a href={s.href}>{s.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4>Company</h4>
            <ul>
              {FOOTER_COMPANY.map((c) => (
                <li key={c.label}><a href={c.href}>{c.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4>Contact</h4>
            <ul>
              {FOOTER_CONTACT.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>
            © {year} Avenue B Design Build. All rights reserved.
          </span>
          <span className={styles.right}>
            Licensed &amp; Insured · Austin, TX
          </span>
        </div>

      </div>
    </footer>
  );
}
