'use client';
import { motion } from 'framer-motion';
import s from './InstagramSection.module.css';

export default function InstagramSection() {
  return (
    <section className={s.section}>
      <div className="container">
        <div className={s.inner}>
          <div>
            <span className="t-label">Follow The Work</span>
            <h2 className={s.title}>Inside Sociofy</h2>
            <p className={s.desc}>
              Campaign launches, creative concepts, behind-the-scenes, and strategies driving growth for our partner brands.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className={s.ctaCard}>
              <span className={s.handle}>@sociofy.online</span>
              <a
                href="https://www.instagram.com/sociofy.online?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-green"
              >
                Follow Us on Instagram ↗
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
