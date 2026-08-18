'use client';
import { motion } from 'framer-motion';
import s from './Hero.module.css';

export default function Hero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className={s.hero}>
      <div className={s.bgGlow} />
      <div className={s.meshGrid} />

      <div className={`container ${s.inner}`}>
        <motion.div
          className={s.tag}
          initial="hidden" animate="show"
          transition={{ duration: 0.6, delay: 0.1 }}
          variants={fadeUp}
        >
          <span className={s.tagDot} />
          <span className="t-label t-label-dark">Digital Marketing Agency</span>
        </motion.div>

        <motion.h1
          className={s.h1}
          initial="hidden" animate="show"
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          variants={fadeUp}
        >
          Hello Brands.<br />
          Let&apos;s Make You<br />
          <em>Impossible to Ignore.</em>
        </motion.h1>

        <motion.div
          initial="hidden" animate="show"
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          variants={fadeUp}
        >
          <p className={s.partnerBadge}>
            <span>🔆</span> Hello Brands — We are your Digital Marketing Partner!
          </p>
          <p className={s.desc}>
            Sociofy is your brand&apos;s hype squad, creative team, and growth partner. We build multi-channel marketing campaigns, brand strategies, and digital experiences engineered to make your brand big.
          </p>
        </motion.div>

        <motion.div
          className={s.ctas}
          initial="hidden" animate="show"
          transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          variants={fadeUp}
        >
          <a href="#contact" className="btn btn-green">Let&apos;s Talk →</a>
          <a href="#work" className="btn btn-ghost-light">Explore Our Work ↓</a>
        </motion.div>

        <motion.div
          className={s.pillars}
          initial="hidden" animate="show"
          transition={{ duration: 0.8, delay: 0.7 }}
          variants={fadeUp}
        >
          <div className={s.pillar}>
            <span className={s.pillarLabel}>01 · Strategy</span>
            <span className={s.pillarText}>Brand Positioning &amp; Growth Roadmaps</span>
          </div>
          <div className={s.pillar}>
            <span className={s.pillarLabel}>02 · Creative</span>
            <span className={s.pillarText}>Social Content &amp; Visual Storytelling</span>
          </div>
          <div className={s.pillar}>
            <span className={s.pillarLabel}>03 · Performance</span>
            <span className={s.pillarText}>Targeted Paid Media &amp; SEO Engine</span>
          </div>
          <div className={s.pillar}>
            <span className={s.pillarLabel}>04 · Products</span>
            <span className={s.pillarText}>Web Platforms &amp; Mobile Applications</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
