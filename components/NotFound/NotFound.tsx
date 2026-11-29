'use client';

import Image from 'next/image';
import css from './NotFound.module.css';
import not_found from '/public/not-found.png';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();
  const handleClear = () => {
    router.replace('/catalog');
  };
  return (
    <div className={css.section}>
      <div className={css.img_container}>
        <Image src={not_found} className={css.image} alt="" fill sizes="400px" />
      </div>
      <h1 className={css.title}>No campers found</h1>
      <p className={css.description}>
        We couldn`t find any campers that match your filters.
        <br />
        Try adjusting your search or clearing some filters.
      </p>
      <div className={css.button_wrapper}>
        <button className={css.clear} type="button" onClick={handleClear}>
          <svg className={css.svg} width="24" height="24" aria-hidden="true">
            <use href="/symbol-defs.svg#close" />
          </svg>
          Clear filters
        </button>
        <button className={css.search} type="button" onClick={handleClear}>
          View all campers
        </button>
      </div>
    </div>
  );
}
