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
import { d360Suite } from '@/data/projects';
import s from '../playoga/page.module.css';

export default function D360Page() {
  const p = d360Suite.products;

  const horizontalItems = [
    { name: 'D360 Corporate Website', type: 'laptop' as const, screenshot: p.website!.screenshot, url: p.website!.url },
    { name: 'D360 Customer App', type: 'phone' as const, screenshot: p.mobile!.screenshot },
    { name: 'D360 Captain App', type: 'phone' as const, screenshot: p.secondaryMobile!.screenshot }
  ];

  return (
    <div className={s.page}>
      <Nav />
      
      {/* ── 1. COMPACT HERO (PROMINENT 1:1 SQUARE LOGO) ── */}
      <section className={s.hero}>
        <div className={s.heroBg} />
        <div className={`container ${s.heroInner}`}>
          <div className={s.squareLogoBox}>
            <Image
              src={d360Suite.logo}
              alt="D360 Logo"
              width={130}
              height={130}
              className={s.logoImg}
            />
          </div>
          <p className={s.suiteTag}>D360 Suite</p>
          <h1 className={s.title}>{d360Suite.tagline}</h1>
          <p className={s.subtitle}>{d360Suite.subtitle}</p>

          <div className={s.deliverablesBar}>
            <span className={s.deliverablePill}>Corporate Website</span>
            <span className={s.deliverablePill}>Customer Android App</span>
            <span className={s.deliverablePill}>Captain Operations App</span>
          </div>

          <a href="#overview" className={s.scrollPrompt}>
            ↓ Explore the platform
          </a>
        </div>
      </section>

      {/* ── 2. STICKY SUB-NAV ── */}
      <div className={s.subNav}>
        <div className={`container ${s.subLinks}`}>
          <a href="#overview" className={s.subLink}>Overview</a>
          <a href="#website" className={s.subLink}>Website</a>
          <a href="#customer" className={s.subLink}>Customer App</a>
          <a href="#captain" className={s.subLink}>Captain App</a>
        </div>
      </div>

      {/* ── 3. COMPACT OVERVIEW ── */}
      <section id="overview" className={s.overviewSection}>
        <div className="container">
          <div className={s.overviewGrid}>
            <div>
              <span className="t-label">Case Study Overview</span>
              <h2 className="t-section-heading" style={{ fontSize: 32, marginTop: 8 }}>
                Connected Operations
              </h2>
            </div>
            <p className={s.overviewText}>
              {d360Suite.overview}
            </p>
          </div>
        </div>
      </section>

      {/* ── 01 CORPORATE WEBSITE (Text LEFT, Laptop RIGHT) ── */}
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
              <span className={s.prodStepNum}>01 · CORPORATE WEBSITE</span>
              <h3 className={s.prodTitle}>{p.website!.name}</h3>
              <p className={s.prodDescription}>
                D360 connects its public-facing corporate website with separate mobile experiences for customers and captains, creating one unified operational platform.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.website!.url}
                  label="Explore Website"
                  screenshot={p.website!.screenshot}
                  typeLabel="Corporate Website"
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
              <LaptopFrame src={p.website!.screenshot} alt="D360 Website" url="d360manpower.com" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 02 CUSTOMER APP (Phone LEFT, Text RIGHT) ── */}
      <section id="customer" className={s.productSection}>
        <div className="container">
          <div className={`${s.productRow} ${s.productRowReversed}`}>
            <motion.div
              className={s.phoneContainer}
              initial={{ opacity: 0, x: -40, scale: 0.97 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <PhoneFrame src={p.mobile!.screenshot} alt="D360 Customer App" />
            </motion.div>

            <motion.div
              className={s.prodMeta}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={s.prodStepNum}>02 · CUSTOMER APP</span>
              <h3 className={s.prodTitle}>{p.mobile!.name}</h3>
              <p className={s.prodDescription}>
                Mobile application allowing residential and commercial clients to request bouncers, security guards, and event personnel.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.mobile!.url}
                  label="View Customer App"
                  screenshot={p.mobile!.screenshot}
                  typeLabel="Google Play Store"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 03 CAPTAIN APP (Text LEFT, Phone RIGHT) ── */}
      <section id="captain" className={s.productSection}>
        <div className="container">
          <div className={s.productRow}>
            <motion.div
              className={s.prodMeta}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={s.prodStepNum}>03 · CAPTAIN OPERATIONS APP</span>
              <h3 className={s.prodTitle}>{p.secondaryMobile!.name}</h3>
              <p className={s.prodDescription}>
                Field operations management app for security captains to track shifts, attendance, guard deployment, and emergency dispatches.
              </p>
              <div style={{ marginTop: 8 }}>
                <LinkPreview
                  href={p.secondaryMobile!.url}
                  label="View Captain App"
                  screenshot={p.secondaryMobile!.screenshot}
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
              <PhoneFrame src={p.secondaryMobile!.screenshot} alt="D360 Captain App" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HORIZONTAL SHOWCASE ── */}
      <HorizontalEcosystem title="D360 Ecosystem Products" items={horizontalItems} />

      {/* ── FINAL ECOSYSTEM CONCLUSION ── */}
      <section className={s.finalEcosystem}>
        <div className="container">
          <div className={s.squareLogoBox} style={{ margin: '0 auto 20px', width: 140, height: 140 }}>
            <Image src={d360Suite.logo} alt="D360" width={100} height={100} style={{ objectFit: 'contain' }} />
          </div>
          <h3 className={s.finalTitle}>Explore D360 Live</h3>
          <p className={s.finalDesc}>A connected security and manpower ecosystem integrating web client acquisition with mobile field management.</p>
          <a href={p.website!.url} target="_blank" rel="noopener noreferrer" className="btn btn-green">
            Visit D360 Website ↗
          </a>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
