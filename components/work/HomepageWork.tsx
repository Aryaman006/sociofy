'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { playogaSuite, d360Suite } from '@/data/projects';
import s from './HomepageWork.module.css';

export default function HomepageWork() {
  return (
    <section id="work" className={s.section}>
      <div className="container">
        <div className={s.header}>
          <span className="t-label">Selected Work</span>
          <h2 className={`t-section-heading ${s.title}`}>
            Digital Product Ecosystems
          </h2>
          <p className={s.desc}>
            Two complete digital ecosystems built by Sociofy. Select a project to view the case study.
          </p>
        </div>

        <div className={s.grid}>
          {/* Playoga Square Tile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Link href="/work/playoga" className={s.squareTile}>
              <div className={s.logoBox}>
                <Image
                  src={playogaSuite.logo}
                  alt="Playoga Suite"
                  width={220}
                  height={80}
                  className={s.logoImg}
                />
              </div>
              <h3 className={s.suiteTitle}>{playogaSuite.name}</h3>
              <p className={s.suiteTagline}>{playogaSuite.tagline}</p>
              <span className={s.ctaText}>
                Explore Playoga Suite Case Study →
              </span>
            </Link>
          </motion.div>

          {/* D360 Square Tile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <Link href="/work/d360" className={s.squareTile}>
              <div className={s.logoBox}>
                <Image
                  src={d360Suite.logo}
                  alt="D360 Suite"
                  width={200}
                  height={80}
                  className={s.logoImg}
                />
              </div>
              <h3 className={s.suiteTitle}>{d360Suite.name}</h3>
              <p className={s.suiteTagline}>{d360Suite.tagline}</p>
              <span className={s.ctaText}>
                Explore D360 Suite Case Study →
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
