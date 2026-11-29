import { Camper } from '@/types/camper';
import css from './CamperDetails.module.css';
import SwiperElement from '../Swiper/SwiperElement';

interface CamperDetailsProps {
  camper: Camper;
}

export default function CamperDetails({ camper }: CamperDetailsProps) {
  const formattedText = (text: string) => {
    return text.length === 2 ? text.toUpperCase() : text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <>
      <section className={css.section}>
        <SwiperElement gallery={camper.gallery} />
        <div className={css.info_box}>
          <div className={css.header}>
            <div className={css.title}>
              <h2>{camper.name}</h2>
              <div className={css.subtitle}>
                <span className={css.text}>
                  <svg className={css.star} width="16" height="16" aria-hidden="true">
                    <use href="/symbol-defs.svg/#star" />
                  </svg>
                  <p>{`${camper.rating} (${camper.totalReviews} Reviews)`}</p>
                </span>

                <span className={css.text}>
                  <svg className={css.svg} width="16" height="16" aria-hidden="true">
                    <use href="/symbol-defs.svg/#map" />
                  </svg>
                  <p>{camper.location}</p>
                </span>
              </div>

              <h2>{`€${camper.price}`}</h2>
            </div>

            <p className={css.description}>{camper.description}</p>
          </div>

          <div className={css.details}>
            <h2>Vehicle details</h2>
            <ul className={css.params}>
              {camper.amenities?.map((item, index) => (
                <li key={index} className={css.params_item}>
                  {formattedText(item)}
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
                <span>{camper.length}</span>
              </li>
              <li>
                <span>Width</span>
                <span>{camper.width}</span>
              </li>
              <li>
                <span>Height</span>
                <span>{camper.height}</span>
              </li>
              <li>
                <span>Tank</span>
                <span>{camper.tank}</span>
              </li>
              <li>
                <span>Consumption</span>
                <span>{camper.consumption}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
