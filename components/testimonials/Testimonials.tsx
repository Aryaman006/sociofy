'use client';
import { motion } from 'framer-motion';
import s from './Testimonials.module.css';

const testimonials = [
  {
    quote: "Working with Sociofy changed how we think about our digital presence. They didn't just build us a website — they built a platform that actually works for our students and reflects what we stand for.",
    name: 'Omkar Innovations Team',
    role: 'Omkar Study · Study Abroad Consultancy',
    avatar: 'O',
  },
  {
    quote: "The attention to detail — from the initial design to the final deployment — was impressive. The D360 platform now covers our entire operation and the apps have made our team's work significantly easier.",
    name: 'D360 Manpower',
    role: 'Security & Manpower · Bengaluru',
    avatar: 'D',
  },
  {
    quote: "Sociofy understood the Playoga vision from day one. The result is a cohesive ecosystem — website, app, and blog — that genuinely represents the quality of what we offer our students.",
    name: 'Playoga Team',
    role: 'Playoga Suite · Digital Wellness Platform',
    avatar: 'P',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={`section ${s.section}`}>
      <div className="container">
        <div className={s.head}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <span className="t-label" style={{ color: 'var(--amber-lt)' }}>Client Voices</span>
            <h2 className="t-section-heading" style={{ marginTop: 10, color: 'var(--white)' }}>
              What our clients say.
            </h2>
          </motion.div>
        </div>
        <div className={s.grid}>
          {testimonials.map((t, i) => (
            <motion.div key={i} className={s.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className={s.quote}>&ldquo;{t.quote}&rdquo;</p>
              <div className={s.sep} />
              <div className={s.foot}>
                <div className={s.avatar}>{t.avatar}</div>
                <div>
                  <p className={s.name}>{t.name}</p>
                  <p className={s.role}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
