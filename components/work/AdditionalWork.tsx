import { additionalWork } from '@/data/projects';
import s from './AdditionalWork.module.css';

export default function AdditionalWork() {
  return (
    <section className={s.section}>
      <div className="container">
        <div className={s.header}>
          <span className="t-label">Selected Experiences</span>
          <h3 className={s.title}>Additional Digital Implementations</h3>
        </div>
        <div className={s.grid}>
          {additionalWork.map((work) => (
            <div key={work.name} className={s.item}>
              <p className={s.itemCat}>{work.category}</p>
              <h4 className={s.itemName}>{work.name}</h4>
              <p className={s.itemDesc}>{work.description}</p>
              <a href={work.url} target="_blank" rel="noopener noreferrer" className={s.itemLink}>
                Visit Experience ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
