'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import s from './Nav.module.css';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isWorkRoute = pathname.startsWith('/work/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={`${s.nav} ${scrolled ? s.navScrolled : ''}`}>
        <div className={s.inner}>
          {/* Brand Logo - Left Aligned */}
          <Link href="/" className={s.logo} aria-label="Sociofy home">
            <Image
              src="/sociofy-platform-icon.png"
              alt="Sociofy Icon"
              width={34}
              height={34}
              className={s.platformIcon}
            />
            <span>Sociofy<span className={s.logoDot}>.</span></span>
          </Link>

          {/* Navigation Links - Centered */}
          <ul className={s.centerNav} role="list">
            <li>
              <Link href="/#services" className={s.link}>
                Services
                <span className={s.linkUnderline} />
              </Link>
            </li>
            <li>
              <Link href="/#work" className={`${s.link} ${isWorkRoute ? s.linkActive : ''}`}>
                Work
                <span className={s.linkUnderline} />
              </Link>
            </li>
            <li>
              <Link href="/#why" className={s.link}>
                About
                <span className={s.linkUnderline} />
              </Link>
            </li>
            <li>
              <Link href="/#contact" className={s.link}>
                Contact
                <span className={s.linkUnderline} />
              </Link>
            </li>
          </ul>

          {/* CTA Button - Right Aligned */}
          <Link href="/#contact" className={s.cta}>
            Let&apos;s Talk
          </Link>

          {/* Mobile Hamburger Button */}
          <button className={s.burger} onClick={() => setOpen(true)} aria-label="Open menu">
            <span className={s.burgerLine} />
            <span className={s.burgerLine} />
            <span className={s.burgerLine} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`${s.mobileMenu} ${open ? s.mobileMenuOpen : ''}`}>
        <button className={s.mobileClose} onClick={close} aria-label="Close menu">✕</button>
        <Link href="/#services" className={s.mobileLink} onClick={close}>Services</Link>
        <Link href="/#work" className={s.mobileLink} onClick={close}>Work</Link>
        <Link href="/#why" className={s.mobileLink} onClick={close}>About</Link>
        <Link href="/#contact" className={s.mobileLink} onClick={close}>Contact</Link>
        <Link href="/#contact" className={s.mobileLink} style={{ color: 'var(--green-light)', marginTop: 16 }} onClick={close}>
          Let&apos;s Talk →
        </Link>
      </div>
    </>
  );
}
