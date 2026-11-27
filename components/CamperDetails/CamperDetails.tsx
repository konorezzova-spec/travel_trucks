import { Camper } from '@/types/camper';
import css from './CamperDetails.module.css';

interface CamperDetailsProps {
  camper: Camper;
}

export default function CamperDetails({ camper }: CamperDetailsProps) {
  return (
    <section className={css.section}>
      <div className={css.swiper}>
        <p>Swiper</p>
      </div>
      <div className={css.info_box}>
        <div className={css.header}>
          <div className={css.title}>
            <h3 className={css.h3}>{camper.name}</h3>

            <div className={css.subtitle}>
              <svg className={css.star} width="16" height="16" aria-hidden="true">
                <use href="/symbol-defs.svg/#star" />
              </svg>

              <p>{`${camper.rating} (${camper.totalReviews} Reviews)`}</p>

              <svg className={css.svg} width="16" height="16" aria-hidden="true">
                <use href="/symbol-defs.svg/#map" />
              </svg>
              <p>{camper.location}</p>
            </div>

            <h3 className={css.h3}>{`€${camper.price}`}</h3>
          </div>

          <p className={css.description}>{camper.description}</p>
        </div>

        <div className={css.details}>
          <h3 className={css.h3}>Vehicle details</h3>
          <ul className={css.params}>
            {camper.amenities.map((item, index) => (
              <li key={index} className={css.params_item}>
                {item}
              </li>
            ))}
          </ul>
          <div className={css.line}></div>
          <ul className={css.numbers}>
            <li>
              <span>Form</span>
              <span>{camper.form}</span>
            </li>
            <li>
              <span>Length</span>
              <span>{camper.length} m</span>
            </li>
            <li>
              <span>Width</span>
              <span>{camper.width} m</span>
            </li>
            <li>
              <span>Height</span>
              <span>{camper.height} m</span>
            </li>
            <li>
              <span>Tank</span>
              <span>{camper.tank} l</span>
            </li>
            <li>
              <span>Consumption</span>
              <span>{camper.consumption} l/100 km</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
