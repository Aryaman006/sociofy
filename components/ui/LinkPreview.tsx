'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import s from './LinkPreview.module.css';

interface LinkPreviewProps {
  href: string;
  label: string;
  screenshot: string;
  typeLabel: string;
  className?: string;
}

export default function LinkPreview({ href, label, screenshot, typeLabel, className = '' }: LinkPreviewProps) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      ref={ref}
      className={`${s.wrapper} ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <a href={href} target="_blank" rel="noopener noreferrer" className={s.link}>
        {label} ↗
      </a>

      <AnimatePresence>
        {hovered && (
          <motion.div
            className={s.preview}
            style={{ left: pos.x, top: pos.y }}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={screenshot}
              alt={label}
              width={300}
              height={180}
              className={s.previewImg}
            />
            <div className={s.previewMeta}>
              <p className={s.previewType}>{typeLabel}</p>
              <p className={s.previewTitle}>{label}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
