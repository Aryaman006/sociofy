'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { faqs } from '@/data/faqs';
import s from './FAQ.module.css';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section id="faq" className={`section ${s.section}`}>
      <div className="container">
        <div className={s.grid}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="t-label">FAQ</span>
            <h2 className={`t-section-heading ${s.sideH2}`}>Frequently Asked Questions</h2>
            <p className={s.sideDesc}>Direct answers about our capabilities, process, and technical deliverable commitments.</p>
          </motion.div>
          <div>
            <div className={s.list}>
              {faqs.map((faq, i) => (
                <div key={i} className={s.item}>
                  <button className={s.q} onClick={() => toggle(i)} aria-expanded={open === i}>
                    {faq.question}
                    <span className={`${s.icon} ${open === i ? s.iconOpen : ''}`}>+</span>
                  </button>
                  <div className={`${s.answer} ${open === i ? s.answerOpen : ''}`}>
                    {faq.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
