'use client';

import CamperList from '@/components/CamperList/CamperList';
import { fetchCamper } from '@/lib/api/clientApi';
import { Camper } from '@/types/camper';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import css from './CatalogPage.module.css';
import Container from '@/components/Container/Container';
import NotFound from '@/components/NotFound/NotFound';
import Loader from '@/components/Loader/Loader';
import Modal from '@/components/Modal/Modal';
import { Filters } from '@/types/filters';
import CamperFilter from '@/components/CamperFilter/CamperFilter';

interface CatalogPageClientProps {
  filters: Filters;
}

export default function CatalogPageClient({ filters }: CatalogPageClientProps) {
  const searchParams = useSearchParams();

  const location = searchParams.get('location') ?? '';
  const form = searchParams.get('form') ?? '';
  const transmission = searchParams.get('transmission') ?? '';
  const engine = searchParams.get('engine') ?? '';

  const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['Camper', { location, form, transmission, engine }],
      initialPageParam: 1,
      retry: 1,
      queryFn: ({ pageParam }) =>
        fetchCamper({ page: pageParam, perPage: 4, location, form, transmission, engine }),
      getNextPageParam: lastPage =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    });

  // Усі завантажені
  const campers: Camper[] = data?.pages.flatMap(page => page.campers) ?? [];

  return (
    <>
      <main>
        <Container className={css.container}>
          <CamperFilter filters={filters} />
          {campers.length > 0 ? (
            <CamperList
              campers={campers}
              fetchNextPage={fetchNextPage}
              isFetchingNextPage={isFetchingNextPage}
              hasNextPage={hasNextPage}
            />
          ) : (
            <NotFound />
          )}

          {isLoading && (
            <Modal>
              <Loader
                h2="Loading tracks..."
                p="Please wait while we fetch the best
                travel trucks for you"
              />
            </Modal>
          )}
          {isError && <p>Failed to load campers</p>}
        </Container>
      </main>
    </>
  );
}
