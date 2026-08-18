import Image from 'next/image';
import s from './PhoneFrame.module.css';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
}

export default function PhoneFrame({ src, alt, className = '' }: PhoneFrameProps) {
  return (
    <div className={`${s.frame} ${className}`}>
      <div className={s.notch}>
        <div className={s.camera} />
      </div>
      <div className={s.screen}>
        <Image
          src={src}
          alt={alt}
          width={400}
          height={860}
          className={s.screenImg}
          quality={90}
        />
        <div className={s.homeBar} />
      </div>
    </div>
  );
}
