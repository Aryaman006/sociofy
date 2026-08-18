import Link from 'next/link';
import Image from 'next/image';
import s from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={s.grid}>
          <div>
            <span className={s.logo}>
              <Image
                src="/sociofy-platform-icon.png"
                alt="Sociofy Platform Icon"
                width={32}
                height={32}
                style={{ objectFit: 'contain', borderRadius: 4 }}
              />
              <span>Sociofy<span className={s.logoDot}>.</span></span>
            </span>
            <p className={s.desc}>Digital Marketing Partner. We craft strategies and digital experiences that make brands big.</p>
          </div>
          <div>
            <p className={s.colTitle}>Selected Work</p>
            <ul className={s.links}>
              <li><Link href="/work/playoga" className={s.link}>Playoga Suite</Link></li>
              <li><Link href="/work/d360" className={s.link}>D360 Suite</Link></li>
            </ul>
          </div>
          <div>
            <p className={s.colTitle}>Capabilities</p>
            <ul className={s.links}>
              <li><a href="/#services" className={s.link}>Brand Strategy</a></li>
              <li><a href="/#services" className={s.link}>Social Media</a></li>
              <li><a href="/#services" className={s.link}>Performance Ads</a></li>
              <li><a href="/#services" className={s.link}>SEO &amp; Growth</a></li>
              <li><a href="/#services" className={s.link}>Web &amp; Apps</a></li>
            </ul>
          </div>
          <div>
            <p className={s.colTitle}>Contact</p>
            <a href="mailto:hello@sociofy.co" className={s.email}>hello@sociofy.co</a>
            <p className={s.detail}>
              <a href="tel:+919155161614" style={{ color: 'var(--green-light)', fontWeight: 700 }}>+91 91551 61614</a><br />
              Ranchi, Jharkhand, India
            </p>
          </div>
        </div>
        <div className={s.bot}>
          <p className={s.copy}>&copy; {new Date().getFullYear()} Sociofy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
