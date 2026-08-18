'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import s from './ContactSection.module.css';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className={s.section}>
      <div className="container">
        <div className={s.grid}>
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="t-label t-label-dark">Let&apos;s Talk</span>
            <h2 className={s.title}>
              Have a Brand<br />Worth <em>Growing?</em>
            </h2>
            <p className={s.p}>
              Sociofy is your brand&apos;s hype squad, your creative besties, and your growth gurus — all rolled into one. Let&apos;s make your brand big.
            </p>

            <div className={s.info}>
              <div className={s.infoRow}>
                <span className={s.infoLabel}>Location</span>
                <span className={s.infoValue}>Ranchi, Jharkhand, India</span>
              </div>
              <div className={s.infoRow}>
                <span className={s.infoLabel}>Direct Call / WhatsApp</span>
                <span className={s.infoValue}>
                  <a href="tel:+919155161614" className={s.phoneLink}>+91 91551 61614</a>
                </span>
              </div>
              <div className={s.infoRow}>
                <span className={s.infoLabel}>Email</span>
                <span className={s.infoValue}>hello@sociofy.co</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {submitted ? (
              <div className={s.form} style={{ textAlign: 'center', padding: '60px 30px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: 'var(--green-light)' }}>Message Received!</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12 }}>Thank you for reaching out. We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className={s.form} onSubmit={handleSubmit}>
                <div className={s.fieldGroup}>
                  <label className={s.label}>Your Name</label>
                  <input className={s.input} required placeholder="Name" />
                </div>
                <div className={s.fieldGroup}>
                  <label className={s.label}>Work Email</label>
                  <input className={s.input} type="email" required placeholder="email@company.com" />
                </div>
                <div className={s.fieldGroup}>
                  <label className={s.label}>Phone Number</label>
                  <input className={s.input} required placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className={s.fieldGroup}>
                  <label className={s.label}>Company / Brand Name</label>
                  <input className={s.input} placeholder="Brand Name" />
                </div>
                <div className={s.fieldGroup}>
                  <label className={s.label}>What can we help you with?</label>
                  <textarea className={s.textarea} required placeholder="Tell us about your brand objectives..." />
                </div>
                <button type="submit" className="btn btn-green" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}>
                  Start a Conversation →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
