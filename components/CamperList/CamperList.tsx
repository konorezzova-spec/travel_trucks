import { Camper } from '@/types/camper';
import css from './CamperList.module.css';
import CamperItem from '../CamperItem/CamperItem';

interface CamperListProps {
  campers: Camper[];
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
}

export default function CamperList({
  campers,
  fetchNextPage,
  isFetchingNextPage,
  hasNextPage,
}: CamperListProps) {
  return (
    <section className={css.section}>
      <ul className={css.list}>
        {campers.map(camper => (
          <CamperItem key={camper.id} item={camper} />
        ))}
      </ul>
      {hasNextPage && (
        <button
          className={css.load_more}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading...' : 'Load more'}
        </button>
      )}
    </section>
  );
}
