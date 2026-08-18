import Image from 'next/image';
import s from './LaptopFrame.module.css';

interface LaptopFrameProps {
  src: string;
  alt: string;
  url?: string;
  className?: string;
}

export default function LaptopFrame({ src, alt, url = 'https://', className = '' }: LaptopFrameProps) {
  return (
    <div className={`${s.frame} ${className}`}>
      <div className={s.chrome}>
        <div className={s.dots}>
          <span className={s.dot} style={{ background: '#FF5F56' }} />
          <span className={s.dot} style={{ background: '#FFBD2E' }} />
          <span className={s.dot} style={{ background: '#27C93F' }} />
        </div>
        <div className={s.urlBar}>🔒 {url}</div>
      </div>
      <div className={s.screen}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={750}
          className={s.screenImg}
          quality={90}
        />
      </div>
    </div>
  );
}
