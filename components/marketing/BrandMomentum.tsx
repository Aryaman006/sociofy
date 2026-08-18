'use client';
import { motion } from 'framer-motion';
import s from './BrandMomentum.module.css';

const steps = [
  { num: '01', title: 'Strategy', desc: 'Audience mapping & competitive angle' },
  { num: '02', title: 'Creative', desc: 'High-impact content & campaigns' },
  { num: '03', title: 'Distribution', desc: 'Social channels & targeted media' },
  { num: '04', title: 'Performance', desc: 'Paid ad scaling & search ranking' },
  { num: '05', title: 'Growth', desc: 'Compounding brand authority' }
];

export default function BrandMomentum() {
  return (
    <section className={s.section}>
      <div className={s.bgGlow} />
      <div className="container">
        <div className={s.head}>
          <span className="t-label t-label-dark">Growth Framework</span>
          <h2 className={s.h2}>
            We Don&apos;t Just Post.<br />We Build <em>Brand Momentum.</em>
          </h2>
        </div>

        <div className={s.flowGrid}>
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              className={s.flowStep}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className={s.stepNum}>{step.num}</span>
              <h3 className={s.stepTitle}>{step.title}</h3>
              <p className={s.stepDesc}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
