import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import CatalogPageClient from './CatalogPage.client';
import { fetchCampers, fetchFilters } from '@/lib/api/serverApi';

export default async function CatalogPage() {
  const queryClient = new QueryClient();

  const [filters] = await Promise.all([
    fetchFilters(),
    queryClient.prefetchInfiniteQuery({
      queryKey: ['Camper', { location: '', form: '', transmission: '', engine: '' }],
      initialPageParam: 1,
      queryFn: () => fetchCampers({ page: 1, perPage: 4 }),
      getNextPageParam: lastPage => {
        return lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined;
      },
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CatalogPageClient filters={filters} />
    </HydrationBoundary>
  );
}
