'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import s from './About.module.css';

const vals = [
  { title: 'Product Mentality', desc: 'We engineer durable platforms, not disposable campaign sites.' },
  { title: 'Full Ownership', desc: 'Strategy, design, and software built in-house under one roof.' },
  { title: 'Data & Precision', desc: 'Accountable to real business outcomes and Play Store metrics.' },
  { title: 'Direct Execution', desc: 'No middle managers or bloated handoffs — direct senior output.' },
];

export default function About() {
  return (
    <section id="about" className={`section ${s.section}`}>
      <div className="container">
        <div className={s.grid}>
          <motion.div
            className={s.imgBox}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/about-team.jpg"
              alt="Sociofy Studio Team"
              width={640} height={480}
              className={s.img}
            />
            <div className={s.caption}>
              <span className={s.captionText}>Marketing · Design · Technology</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="t-label">About Sociofy</span>
            <h2 className={`t-section-heading ${s.h2}`}>
              Strategists, designers,<br />and <em>product engineers.</em>
            </h2>
            <p className={s.p}>
              Sociofy operates at the convergence of marketing strategy, brand identity, and custom software development. We help ambitious brands build complete digital product ecosystems that drive measurable commercial growth.
            </p>
            <p className={s.p}>
              Unlike traditional marketing agencies that outsource technical development or software shops that lack marketing strategy, we maintain full technical and creative capability under one roof.
            </p>
            <div className={s.vals}>
              {vals.map((v) => (
                <div key={v.title} className={s.val}>
                  <p className={s.valTitle}>{v.title}</p>
                  <p className={s.valDesc}>{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
