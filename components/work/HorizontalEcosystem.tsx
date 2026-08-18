import LaptopFrame from '@/components/ui/LaptopFrame';
import PhoneFrame from '@/components/ui/PhoneFrame';
import s from './HorizontalEcosystem.module.css';

interface ProductItem {
  name: string;
  type: 'laptop' | 'phone';
  screenshot: string;
  url?: string;
}

interface HorizontalEcosystemProps {
  title: string;
  items: ProductItem[];
}

export default function HorizontalEcosystem({ title, items }: HorizontalEcosystemProps) {
  return (
    <div className={s.wrapper}>
      <div className="container">
        <div className={s.header}>
          <span className="t-label">Horizontal Showcase</span>
          <h3 className="t-section-heading" style={{ fontSize: 32, marginTop: 6 }}>{title}</h3>
        </div>
      </div>

      <div className={`container ${s.track}`}>
        {items.map((item) => (
          <div key={item.name} className={s.item}>
            {item.type === 'laptop' ? (
              <LaptopFrame src={item.screenshot} alt={item.name} url={item.url} />
            ) : (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <PhoneFrame src={item.screenshot} alt={item.name} />
              </div>
            )}
            <h4 className={s.itemTitle}>{item.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
