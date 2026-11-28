import { FaStar, FaRegStar, FaStarHalfAlt } from 'react-icons/fa';
import css from './Rating.module.css';

interface RatingProps {
  rating: number;
}

export default function Rating({ rating }: RatingProps) {
  return (
    <div className={css.rating}>
      {Array.from({ length: 5 }, (_, index) => {
        const value = rating - index;

        return value >= 1 ? (
          <FaStar key={index} className={css.star} />
        ) : value >= 0.5 ? (
          <FaStarHalfAlt key={index} className={css.star} />
        ) : (
          <FaRegStar key={index} className={css.star} />
        );
      })}
    </div>
  );
}
