'use client';
import { motion } from 'framer-motion';
import s from './WhatWeDo.module.css';

const capabilities = [
  {
    num: '01',
    name: 'Brand & Creative',
    tags: ['Brand Strategy', 'Visual Identity', 'Brand Messaging', 'Campaign Concepts', 'Art Direction', 'Copywriting']
  },
  {
    num: '02',
    name: 'Social & Content',
    tags: ['Content Strategy', 'Social Management', 'Video & Motion', 'Influencer Collaborations', 'Creator Campaigns']
  },
  {
    num: '03',
    name: 'Performance & Growth',
    tags: ['Meta Ads (IG/FB)', 'Google Search & Display', 'Targeted Funnels', 'Acquisition Strategy', 'Conversion Rate Opt.']
  },
  {
    num: '04',
    name: 'Search & Visibility',
    tags: ['Technical SEO', 'Keyword Research', 'Content Marketing', 'Digital PR', 'Reputation Management']
  },
  {
    num: '05',
    name: 'Retention & CRM',
    tags: ['Email Campaigns', 'Customer Lifecycle', 'Audience Segmentation', 'Retention Workflows']
  },
  {
    num: '06',
    name: 'Digital Products',
    tags: ['Conversion Websites', 'Campaign Landing Pages', 'Web Applications', 'Play Store Mobile Apps']
  }
];

export default function WhatWeDo() {
  return (
    <section id="services" className={s.section}>
      <div className="container">
        <div className={s.head}>
          <span className="t-label">Capabilities</span>
          <h2 className={`t-section-heading ${s.headTitle}`}>
            Full-service digital marketing.
          </h2>
          <p className={s.headDesc}>
            Everything your brand needs to build attention, drive customer acquisition, and scale revenue online.
          </p>
        </div>

        <div className={s.categoriesList}>
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.num}
              className={s.catItem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <span className={s.catNum}>{cap.num}</span>
              <h3 className={s.catName}>{cap.name}</h3>
              <div className={s.servicesTags}>
                {cap.tags.map((t) => (
                  <span key={t} className={s.tag}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
