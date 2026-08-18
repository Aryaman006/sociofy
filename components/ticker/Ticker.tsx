import s from './Ticker.module.css';

const items = [
  'Digital Strategy','Performance Marketing','Web Applications',
  'Mobile Applications (Play Store)','Brand Identity','SEO & Content Systems',
  'UI/UX Design','Platform Engineering','Growth Systems'
];

export default function Ticker() {
  const all = [...items, ...items, ...items];
  return (
    <div className={s.wrap} aria-hidden="true">
      <div className={s.track}>
        {all.map((item, i) => (
          <span key={i} className={s.item}>
            <span className={s.dot} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
