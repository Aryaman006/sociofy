'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/nav/Nav';
import Footer from '@/components/footer/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import LaptopFrame from '@/components/ui/LaptopFrame';
import PhoneFrame from '@/components/ui/PhoneFrame';
import LinkPreview from '@/components/ui/LinkPreview';
import HorizontalEcosystem from '@/components/work/HorizontalEcosystem';
import { playogaSuite } from '@/data/projects';
import s from './page.module.css';

export default function PlayogaPage() {
  const p = playogaSuite.products;

  const horizontalItems = [
    { name: 'Playoga Website', type: 'laptop' as const, screenshot: p.website!.screenshot, url: p.website!.url },
    { name: 'Playoga Web App', type: 'laptop' as const, screenshot: p.webapp!.screenshot, url: p.webapp!.url },
    { name: 'Playoga Android App', type: 'phone' as const, screenshot: p.mobile!.screenshot },
    { name: 'Playoga Content Blog', type: 'laptop' as const, screenshot: p.blog!.screenshot, url: p.blog!.url }
  ];

  return (
    <div className={s.page}>
      <Nav />
      
      {/* ── 1. COMPACT HERO (NO SCREENSHOTS, PROMINENT 1:1 SQUARE LOGO) ── */}
      <section className={s.hero}>
        <div className={s.heroBg} />
        <div className={`container ${s.heroInner}`}>
          <div className={s.squareLogoBox}>
            <Image
              src={playogaSuite.logo}
              alt="Playoga Logo"
              width={130}
              height={130}
              className={s.logoImg}
            />
          </div>
          <p className={s.suiteTag}>Playoga Suite</p>
          <h1 className={s.title}>{playogaSuite.tagline}</h1>
          <p className={s.subtitle}>{playogaSuite.subtitle}</p>

          <div className={s.deliverablesBar}>
            <span className={s.deliverablePill}>Website</span>
            <span className={s.deliverablePill}>Web Application</span>
            <span className={s.deliverablePill}>Mobile App</span>
            <span className={s.deliverablePill}>Content Platform</span>
          </div>

          <a href="#overview" className={s.scrollPrompt}>
            ↓ Explore the ecosystem
          </a>
        </div>
      </section>

      {/* ── 2. STICKY SUB-NAV ── */}
      <div className={s.subNav}>
        <div className={`container ${s.subLinks}`}>
          <a href="#overview" className={s.subLink}>Overview</a>
          <a href="#website" className={s.subLink}>Website</a>
          <a href="#webapp" className={s.subLink}>Web App</a>
          <a href="#mobile" className={s.subLink}>Mobile App</a>
          <a href="#blog" className={s.subLink}>Content</a>
        </div>
      </div>

      {/* ── 3. COMPACT OVERVIEW ── */}
      <section id="overview" className={s.overviewSection}>
        <div className="container">
          <div className={s.overviewGrid}>
            <div>
              <span className="t-label">Case Study Overview</span>
              <h2 className="t-section-heading" style={{ fontSize: 32, marginTop: 8 }}>
                The Connected Platform
              </h2>
            </div>
            <p className={s.overviewText}>
              {playogaSuite.overview}
            </p>
          </div>
        </div>
      </section>

      {/* ── 01 WEBSITE (Text LEFT, Laptop RIGHT) ── */}
      <section id="website" className={s.productSection}>
        <div className="container">
          <div className={s.productRow}>
            <motion.div
              className={s.prodMeta}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={s.prodStepNum}>01 · MARKETING WEBSITE</span>
              <h3 className={s.prodTitle}>{p.website!.name}</h3>
              <p className={s.prodDescription}>
                High-conversion editorial web presence built for course discovery, doctor credentials, and brand storytelling.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.website!.url}
                  label="Explore Website"
                  screenshot={p.website!.screenshot}
                  typeLabel="Marketing Website"
                />
              </div>
            </motion.div>

            <motion.div
              className={s.laptopContainer}
              initial={{ opacity: 0, x: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <LaptopFrame src={p.website!.screenshot} alt="Playoga Website" url="playoga.co.in" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 02 WEB APPLICATION (Laptop LEFT, Text RIGHT) ── */}
      <section id="webapp" className={s.productSection}>
        <div className="container">
          <div className={`${s.productRow} ${s.productRowReversed}`}>
            <motion.div
              className={s.laptopContainer}
              initial={{ opacity: 0, x: -40, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <LaptopFrame src={p.webapp!.screenshot} alt="Playoga Web App" url="app.playoga.co.in" />
            </motion.div>

            <motion.div
              className={s.prodMeta}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={s.prodStepNum}>02 · WEB APPLICATION</span>
              <h3 className={s.prodTitle}>{p.webapp!.name}</h3>
              <p className={s.prodDescription}>
                The Playoga web app brings the core experience online, giving students a dedicated private learning portal to access live streaming sessions and course routines.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.webapp!.url}
                  label="Open Web App"
                  screenshot={p.webapp!.screenshot}
                  typeLabel="Student Portal"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 03 MOBILE APP (Text LEFT, Phone RIGHT) ── */}
      <section id="mobile" className={s.productSection}>
        <div className="container">
          <div className={s.productRow}>
            <motion.div
              className={s.prodMeta}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={s.prodStepNum}>03 · MOBILE EXPERIENCE</span>
              <h3 className={s.prodTitle}>{p.mobile!.name}</h3>
              <p className={s.prodDescription}>
                Native Android mobile companion live on the Google Play Store giving users on-the-go access to wellness routines and daily practice tracking.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.mobile!.url}
                  label="View on Android"
                  screenshot={p.mobile!.screenshot}
                  typeLabel="Google Play Store"
                />
              </div>
            </motion.div>

            <motion.div
              className={s.phoneContainer}
              initial={{ opacity: 0, x: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <PhoneFrame src={p.mobile!.screenshot} alt="Playoga Mobile App" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 04 CONTENT BLOG (Laptop LEFT, Text RIGHT) ── */}
      <section id="blog" className={s.productSection}>
        <div className="container">
          <div className={`${s.productRow} ${s.productRowReversed}`}>
            <motion.div
              className={s.laptopContainer}
              initial={{ opacity: 0, x: -40, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <LaptopFrame src={p.blog!.screenshot} alt="Playoga Blog" url="blog.playoga.co.in" />
            </motion.div>

            <motion.div
              className={s.prodMeta}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={s.prodStepNum}>04 · CONTENT PLATFORM</span>
              <h3 className={s.prodTitle}>{p.blog!.name}</h3>
              <p className={s.prodDescription}>
                SEO content blog platform driving organic search growth and serving educational wellness articles to new audiences.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.blog!.url}
                  label="Read the Blog"
                  screenshot={p.blog!.screenshot}
                  typeLabel="Content Blog"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HORIZONTAL SHOWCASE ── */}
      <HorizontalEcosystem title="Playoga Ecosystem Products" items={horizontalItems} />

      {/* ── FINAL ECOSYSTEM CONCLUSION ── */}
      <section className={s.finalEcosystem}>
        <div className="container">
          <div className={s.squareLogoBox} style={{ margin: '0 auto 20px', width: 140, height: 140 }}>
            <Image src={playogaSuite.logo} alt="Playoga" width={100} height={100} style={{ objectFit: 'contain' }} />
          </div>
          <h3 className={s.finalTitle}>Explore Playoga Live</h3>
          <p className={s.finalDesc}>A unified digital wellness suite engineered for brand expansion and student portal engagement.</p>
          <a href={p.website!.url} target="_blank" rel="noopener noreferrer" className="btn btn-green">
            Visit Playoga Website ↗
          </a>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
