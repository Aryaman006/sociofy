'use client';
import { motion } from 'framer-motion';
import { services } from '@/data/services';
import s from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className={`section ${s.section}`}>
      <div className="container">
        <div className={s.head}>
          <div>
            <span className="t-label">Capabilities</span>
            <h2 className="t-section-heading" style={{ marginTop: 10 }}>
              Marketing. Design.<br />Technology.
            </h2>
          </div>
          <p className={s.headDesc}>
            Strategy, creative execution, and platform engineering integrated into a single team.
          </p>
        </div>

        <div className={s.grid}>
          {services.map((svc, ci) => (
            <div key={svc.category} className={s.col}>
              <div className={s.colHeader}>{svc.category}</div>
              {svc.items.map((item, ii) => (
                <motion.div
                  key={item.name}
                  className={s.item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: ci * 0.08 + ii * 0.04 }}
                >
                  <p className={s.itemName}>{item.name}</p>
                  <p className={s.itemDesc}>{item.description}</p>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
