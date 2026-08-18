'use client';
import { motion } from 'framer-motion';
import s from './CTA.module.css';

export default function CTA() {
  return (
    <section id="cta" className={s.section}>
      <div className={s.bgGlow} />
      <div className={`container ${s.inner}`}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="t-label t-label-dark">Start a Project</span>
        </motion.div>
        <motion.h2
          className={s.h2}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Have a digital product<br />worth <em>building?</em>
        </motion.h2>
        <motion.p
          className={s.p}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Tell us about your objectives. We will outline a clear roadmap for your marketing and product development.
        </motion.p>
        <motion.div
          className={s.btns}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a href="mailto:hello@sociofy.co" className="btn btn-green">Start a Conversation →</a>
          <a href="tel:+910000000000" className="btn btn-ghost-light">Schedule a Call</a>
        </motion.div>
      </div>
    </section>
  );
}
