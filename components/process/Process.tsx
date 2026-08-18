'use client';
import { motion } from 'framer-motion';
import s from './Process.module.css';

const steps = [
  { n: '01', name: 'Discover', desc: 'Deep dive into audience psychology, competitive edge, and technical architecture.' },
  { n: '02', name: 'Strategize', desc: 'Formulate channel strategy, UX flows, brand positioning, and milestone delivery.' },
  { n: '03', name: 'Design', desc: 'Craft editorial visual identity, UI systems, and high-conversion user interfaces.' },
  { n: '04', name: 'Build', desc: 'Engineer scalable websites, custom web portals, and Play Store Android applications.' },
  { n: '05', name: 'Launch', desc: 'Orchestrate multi-channel launch campaigns with rigorous quality assurance.' },
  { n: '06', name: 'Grow', desc: 'Relentless post-launch optimization through performance data and search metrics.' },
];

export default function Process() {
  return (
    <section id="process" className={`section ${s.section}`}>
      <div className="container">
        <div className={s.head}>
          <span className="t-label t-label-dark">Our Approach</span>
          <h2 className="t-section-heading" style={{ marginTop: 10, color: 'var(--text-on-dark)' }}>
            From vision to product.
          </h2>
        </div>
        <div className={s.grid}>
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              className={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <p className={s.num}>{step.n}</p>
              <h3 className={s.name}>{step.name}</h3>
              <p className={s.desc}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
