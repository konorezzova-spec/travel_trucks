'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchReviews } from '@/lib/api/clientApi';
import Loader from '../Loader/Loader';
import css from './CamperReviews.module.css';
import Rating from '../Rating/Rating';

interface CamperReviewsProps {
  camperId: string;
}

export default function CamperReviews({ camperId }: CamperReviewsProps) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['reviews', camperId],
    queryFn: () => fetchReviews(camperId),
  });

  return (
    <>
      <section className={css.wrapper}>
        {data?.map(item => (
          <div key={item.id} className={css.container}>
            <div className={css.title}>
              <p className={css.label}>{item.reviewer_name.slice(0, 1)}</p>
              <div className={css.name}>
                <p>{item.reviewer_name}</p>
                <Rating rating={item.reviewer_rating} />
              </div>
            </div>
            <p className={css.comment}>{item.comment}</p>
          </div>
        ))}
        {isLoading && <Loader h2="Loading..." p="Please wait." />}
        {isError && <p>Failed to load reviews</p>}
      </section>
    </>
  );
}
