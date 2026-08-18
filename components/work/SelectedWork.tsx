'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import LaptopFrame from '@/components/ui/LaptopFrame';
import PhoneFrame from '@/components/ui/PhoneFrame';
import { playogaSuite, d360Suite } from '@/data/projects';
import s from './SelectedWork.module.css';

export default function SelectedWork() {
  return (
    <section id="work" className={s.section}>
      <div className="container">
        <div className={s.header}>
          <span className="t-label">Selected Work</span>
          <h2 className={`t-section-heading ${s.title}`}>
            Two ecosystems.<br />Built from the ground up.
          </h2>
          <p className={s.subtitle}>
            We engineer complete digital product suites — integrating web portals, custom backends, and native mobile apps.
          </p>
        </div>

        {/* ── 1. PLAYOGA SUITE ── */}
        <motion.div
          className={s.suiteCard}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={s.suiteHeader}>
            <div className={s.brandGroup}>
              <div className={s.logoContainer}>
                <Image
                  src={playogaSuite.logo}
                  alt="Playoga Suite Logo"
                  width={160} height={44}
                  className={s.suiteLogo}
                />
              </div>
              <div>
                <h3 className={s.suiteName}>{playogaSuite.name}</h3>
                <p className={s.suiteTagline}>{playogaSuite.tagline}</p>
              </div>
            </div>
            <p className={s.suiteDescription}>{playogaSuite.subtitle}</p>
          </div>

          <div className={s.playogaComposition}>
            <div className={s.playogaLeftStack}>
              <div>
                <LaptopFrame
                  src={playogaSuite.products.website!.screenshot}
                  alt="Playoga Marketing Site"
                  url="playoga.co.in"
                />
                <span className={s.compLabel}>01 · Marketing Website</span>
              </div>
              <div>
                <LaptopFrame
                  src={playogaSuite.products.webapp!.screenshot}
                  alt="Playoga Web App"
                  url="app.playoga.co.in"
                />
                <span className={s.compLabel}>02 · Student Learning Web App</span>
              </div>
            </div>

            <div className={s.playogaRightStack}>
              <div>
                <PhoneFrame
                  src={playogaSuite.products.mobile!.screenshot}
                  alt="Playoga Android App"
                />
                <span className={s.compLabel}>03 · Native Android App</span>
              </div>
              <div style={{ width: '100%' }}>
                <LaptopFrame
                  src={playogaSuite.products.blog!.screenshot}
                  alt="Playoga Blog Platform"
                  url="blog.playoga.co.in"
                />
                <span className={s.compLabel}>04 · SEO Blog Platform</span>
              </div>
            </div>
          </div>

          <div className={s.productBadges}>
            <span className={s.badge}>Website</span>
            <span className={s.badge}>Web Application</span>
            <span className={s.badge}>Android Mobile App</span>
            <span className={s.badge}>Content Platform</span>
          </div>

          <div className={s.cardFooter}>
            <Link href="/work/playoga" className={s.ctaLink}>
              Explore Playoga Suite Case Study →
            </Link>
          </div>
        </motion.div>

        {/* ── 2. D360 SUITE ── */}
        <motion.div
          className={s.suiteCard}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={s.suiteHeader}>
            <div className={s.brandGroup}>
              <div className={s.logoContainer}>
                <Image
                  src={d360Suite.logo}
                  alt="D360 Suite Logo"
                  width={140} height={44}
                  className={s.suiteLogo}
                />
              </div>
              <div>
                <h3 className={s.suiteName}>{d360Suite.name}</h3>
                <p className={s.suiteTagline}>{d360Suite.tagline}</p>
              </div>
            </div>
            <p className={s.suiteDescription}>{d360Suite.subtitle}</p>
          </div>

          <div className={s.d360Composition}>
            <div>
              <LaptopFrame
                src={d360Suite.products.website!.screenshot}
                alt="D360 Corporate Website"
                url="d360manpower.com"
              />
              <span className={s.compLabel}>01 · Corporate Web Platform</span>
            </div>

            <div className={s.d360Phones}>
              <div>
                <PhoneFrame
                  src={d360Suite.products.mobile!.screenshot}
                  alt="D360 Customer App"
                />
                <span className={s.compLabel}>02 · Customer App</span>
              </div>
              <div>
                <PhoneFrame
                  src={d360Suite.products.secondaryMobile!.screenshot}
                  alt="D360 Captain App"
                />
                <span className={s.compLabel}>03 · Captain App</span>
              </div>
            </div>
          </div>

          <div className={s.productBadges}>
            <span className={s.badge}>Corporate Website</span>
            <span className={s.badge}>Customer Android App</span>
            <span className={s.badge}>Captain Field App</span>
          </div>

          <div className={s.cardFooter}>
            <Link href="/work/d360" className={s.ctaLink}>
              Explore D360 Suite Case Study →
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
