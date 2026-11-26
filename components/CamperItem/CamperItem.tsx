import css from './CamperItem.module.css';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Camper } from '@/types/camper';
import Link from 'next/link';

interface CamperItemProps {
  item: Camper;
}

export default function CamperItem({ item }: CamperItemProps) {
  const router = useRouter();
  const handleClick = () => {
    router.push(`Campers/${item.id}`);
  };
  return (
    <>
      <li className={css.camper_container}>
        <div className={css.image_container}>
          <Image
            src={
              item.coverImage ||
              'https://res.cloudinary.com/rvojizer/image/upload/v1794845540/Placeholder_Image.jpg'
            }
            alt="Camper image"
            className={css.image}
            fill
            sizes="100vw"
            unoptimized
          ></Image>
        </div>

        <div className={css.info}>
          <div className={css.title}>
            <h3>{item.name}</h3>
            <h3>{`€${item.price}`}</h3>
          </div>

          <div className={css.subtitle}>
            <svg className={css.star} width="16" height="16" aria-hidden="true">
              <use href="/symbol-defs.svg/#star" />
            </svg>

            <p>{`${item.rating} (${item.totalReviews} Reviews)`}</p>

            <svg className={css.svg} width="16" height="16" aria-hidden="true">
              <use href="/symbol-defs.svg/#map" />
            </svg>
            <p>{item.location}</p>
          </div>

          <p className={css.description}>{item.description}</p>

          <ul className={css.params}>
            <li className={css.params_item}>
              {' '}
              <svg className={css.svg} width="20" height="20" aria-hidden="true">
                <use href="/symbol-defs.svg/#engine" />
              </svg>{' '}
              <span>{item.engine}</span>
            </li>
            <li className={css.params_item}>
              <svg className={css.svg} width="20" height="20" aria-hidden="true">
                <use href="/symbol-defs.svg/#transmission" />
              </svg>{' '}
              <span>{item.transmission}</span>
            </li>
            <li className={css.params_item}>
              <svg className={css.svg} width="20" height="20" aria-hidden="true">
                <use href="/symbol-defs.svg/#form" />
              </svg>{' '}
              <span>{item.form}</span>
            </li>
          </ul>

          <Link href={`/catalog/${item.id}`}>Load more</Link>
        </div>
      </li>
    </>
  );
}
