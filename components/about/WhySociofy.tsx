'use client';
import { motion } from 'framer-motion';
import s from './WhySociofy.module.css';

export default function WhySociofy() {
  return (
    <section id="why" className={s.section}>
      <div className={s.bgGlow} />
      <div className="container">
        <div className={s.grid}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="t-label t-label-dark">Why Sociofy</span>
            <h2 className={s.title}>
              We Don&apos;t Just Market Brands.<br />We Help <em>Build Them.</em>
            </h2>
            <p className={s.desc}>
              Most agencies give you creative ideas without technical capability, or performance ads without brand strategy. Sociofy brings strategy, creative content, performance marketing, and software engineering into one cohesive team.
            </p>
            <p className={s.desc}>
              Whether your business needs viral social campaigns, high-ROAS ad funnels, or a complete digital product ecosystem — we take full ownership of the result.
            </p>
          </motion.div>

          <motion.div
            className={s.list}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={s.item}>
              <span className={s.itemIcon}>✓</span>
              <div>
                <h4 className={s.itemTitle}>Creative + Performance Balanced</h4>
                <p className={s.itemDesc}>Memorable branding aligned directly with measurable commercial metrics.</p>
              </div>
            </div>
            <div className={s.item}>
              <span className={s.itemIcon}>✓</span>
              <div>
                <h4 className={s.itemTitle}>In-House Product Engineering</h4>
                <p className={s.itemDesc}>When your campaign needs a custom web portal or mobile app, our dev team builds it.</p>
              </div>
            </div>
            <div className={s.item}>
              <span className={s.itemIcon}>✓</span>
              <div>
                <h4 className={s.itemTitle}>Direct Partner Engagement</h4>
                <p className={s.itemDesc}>You work directly with the strategists and creators executing your growth.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
