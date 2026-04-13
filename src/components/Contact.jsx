import { useState } from 'react';
import { CONTACT_INFO, PROJECT_TYPES, BUDGET_RANGES } from '../data/index.js';
import styles from './Contact.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', budget: '', projectType: '', message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission — swap with real API/Formspree/EmailJS call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* ── Left: info ── */}
          <div className={styles.info}>
            <p className={`${styles.eyebrow} sr`}>Get In Touch</p>
            <h2 className={`${styles.title} sr sr-d1`}>
              Let's Build Something<br /><em>Remarkable</em> Together
            </h2>
            <p className={`${styles.intro} sr sr-d2`}>
              Fill out the form and one of our project specialists will reach out
              within one business day to schedule your free consultation and
              discuss your vision.
            </p>

            <div className={`${styles.details} sr sr-d3`}>
              {CONTACT_INFO.map((c) => (
                <div className={styles.detailItem} key={c.label}>
                  <div className={styles.detailIcon}>{c.icon}</div>
                  <div>
                    <div className={styles.detailLabel}>{c.label}</div>
                    <div className={styles.detailVal} style={{ whiteSpace: 'pre-line' }}>
                      {c.val}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className={`sr sr-d2`}>
            {submitted ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.successTitle}>Thank you!</h3>
                <p className={styles.successText}>
                  We've received your request and will be in touch within one
                  business day to schedule your free consultation.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name" name="name" type="text"
                      placeholder="Your full name"
                      value={form.name} onChange={handleChange} required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email" name="email" type="email"
                      placeholder="your@email.com"
                      value={form.email} onChange={handleChange} required
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      placeholder="(512) 000-0000"
                      value={form.phone} onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="budget">Estimated Budget</label>
                    <select id="budget" name="budget" value={form.budget} onChange={handleChange}>
                      <option value="">Select a range</option>
                      {BUDGET_RANGES.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="projectType">Project Type</label>
                  <select id="projectType" name="projectType" value={form.projectType} onChange={handleChange} required>
                    <option value="">Select your project type</option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message">Tell Us About Your Project</label>
                  <textarea
                    id="message" name="message" rows={5}
                    placeholder="Share your vision, timeline, property details, or any questions. The more we know, the more helpful your consultation will be."
                    value={form.message} onChange={handleChange} required
                  />
                </div>

                <p className={styles.consent}>
                  By submitting this form, you agree to be contacted by an Avenue B Design
                  Build representative. We never share your information with third parties.
                </p>

                <button type="submit" className={styles.submit} disabled={loading}>
                  {loading ? 'Sending…' : 'Request Your Free Estimate →'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
