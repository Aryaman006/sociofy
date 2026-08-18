'use client';
import { motion } from 'framer-motion';
import s from './ClientNeeds.module.css';

const needs = [
  { problem: 'Launch a brand with immediate impact', solution: 'We build your positioning, identity, messaging, and debut marketing campaign.' },
  { problem: 'Turn social media into a real audience', solution: 'We create platform-native content and creative direction people actually want to engage with.' },
  { problem: 'Stop wasting ad spend & scale acquisition', solution: 'We structure high-ROAS Meta and Google ad funnels targeted to real buyers.' },
  { problem: 'Rank at the top of Google search', solution: 'We execute technical SEO and content systems that capture organic search intent.' },
  { problem: 'Build a website that converts visitors', solution: 'We design high-converting editorial landing pages and custom web platforms.' },
  { problem: 'Build a custom web portal or mobile app', solution: 'Our in-house development team builds custom web applications and native Android apps.' }
];

export default function ClientNeeds() {
  return (
    <section className={s.section}>
      <div className="container">
        <div className={s.header}>
          <span className="t-label">Client Objectives</span>
          <h2 className="t-section-heading" style={{ marginTop: 10 }}>
            Maybe you need to...
          </h2>
        </div>

        <div className={s.grid}>
          {needs.map((n, i) => (
            <motion.div
              key={n.problem}
              className={s.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <h3 className={s.problem}>&ldquo;{n.problem}&rdquo;</h3>
              <p className={s.solution}>{n.solution}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
