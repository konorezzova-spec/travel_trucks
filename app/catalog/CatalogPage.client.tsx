'use client';

import CamperFilter from '@/components/CamperFilter/CamperFilter';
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

export default function CatalogPageClient() {
  const searchParams = useSearchParams();

  const forms = searchParams.get('form') ?? '';
  const transmissions = searchParams.get('transmissions') ?? '';
  const engines = searchParams.get('engines') ?? '';

  const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['Camper', { forms, transmissions, engines }],
      initialPageParam: 1,
      // placeholderData: keepPreviousData,
      retry: 1,
      queryFn: ({ pageParam }) =>
        fetchCamper({ page: pageParam, perPage: 4, forms, transmissions, engines }),
      getNextPageParam: lastPage =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    });

  // Усі завантажені
  const campers: Camper[] = data?.pages.flatMap(page => page.campers) ?? [];

  // const campers: Camper[] = [
  //   {
  //     id: 'cmqv06hzn004hyyxtjyv3y6nl',
  //     name: 'Alpine Roamer S1',
  //     price: 11000,
  //     rating: 4.5,
  //     location: 'Ukraine, Kyiv',
  //     description:
  //       'The Alpine Roamer S1 is a refined semi-integrated motorhome that strikes the perfect balance between a compact cab and a spacious living area. Designed for couples or small families, it combines a modern diesel engine with a well-thought-out interior, making every journey as comfortable as it is memorable.',
  //     form: 'semi_integrated',
  //     length: '6.8m',
  //     width: '2.3m',
  //     height: '3.2m',
  //     tank: '160l',
  //     consumption: '22l/100km',
  //     transmission: 'automatic',
  //     engine: 'diesel',
  //     amenities: ['ac', 'bathroom', 'kitchen', 'radio', 'refrigerator', 'water'],
  //     createdAt: '2026-06-26T14:05:05.555Z',
  //     updatedAt: '2026-06-26T14:05:05.555Z',
  //     coverImage:
  //       'https://ac.goit.global/fullstack/career/campers/cruise-america-c-21/cruise-america-c-21-1.jpg',
  //     totalReviews: 2,
  //   },
  //   {
  //     id: 'cmqv06i160070yyxt0zaj0d7z',
  //     name: 'Ampere Roam 85',
  //     price: 15500,
  //     rating: 4.7,
  //     location: 'Ukraine, Odesa',
  //     description:
  //       'The Ampere Roam 85 is our flagship electric motorhome — a fully integrated beast powered by a 105 kWh battery pack. Built for those who demand the best, it delivers a full suite of premium amenities inside a spacious integrated body, all with zero emissions. The silent, powerful drive redefines what a high-end motorhome can be.',
  //     form: 'integrated',
  //     length: '8.2m',
  //     width: '2.6m',
  //     height: '3.85m',
  //     tank: '105kWh',
  //     consumption: '35kWh/100km',
  //     transmission: 'automatic',
  //     engine: 'electric',
  //     amenities: ['ac', 'bathroom', 'kitchen', 'tv', 'radio', 'refrigerator', 'microwave', 'water'],
  //     createdAt: '2026-06-26T14:05:05.611Z',
  //     updatedAt: '2026-06-26T14:05:05.611Z',
  //     coverImage:
  //       'https://ac.goit.global/fullstack/career/campers/wild-explorer/wild-explorer-1.jpg',
  //     totalReviews: 2,
  //   },
  //   {
  //     id: 'cmqv06i3e00apyyxtr3g5pnf1',
  //     name: 'Apex Hybrid Liner',
  //     price: 15000,
  //     rating: 4.7,
  //     location: 'Ukraine, Odesa',
  //     description:
  //       'The Apex Hybrid Liner is a flagship hybrid integrated motorhome that sets the standard for long-distance comfort. Its efficient hybrid powertrain cuts fuel costs dramatically on extended tours, while the premium interior — full kitchen, entertainment system, and spacious bathroom — delivers a truly first-class experience.',
  //     form: 'integrated',
  //     length: '8.8m',
  //     width: '2.65m',
  //     height: '3.95m',
  //     tank: '280l',
  //     consumption: '22l/100km',
  //     transmission: 'automatic',
  //     engine: 'hybrid',
  //     amenities: [
  //       'ac',
  //       'bathroom',
  //       'kitchen',
  //       'tv',
  //       'radio',
  //       'refrigerator',
  //       'microwave',
  //       'gas',
  //       'water',
  //     ],
  //     createdAt: '2026-06-26T14:05:05.690Z',
  //     updatedAt: '2026-06-26T14:05:05.690Z',
  //     coverImage:
  //       'https://ac.goit.global/fullstack/career/campers/road-bear-a-30-32/road-bear-a-30-32-1.jpg',
  //     totalReviews: 2,
  //   },
  //   {
  //     id: 'cmqv06i1s007zyyxt53zaqvs0',
  //     name: 'Basecamp Alcove 26H',
  //     price: 11000,
  //     rating: 4.5,
  //     location: 'Ukraine, Lviv',
  //     description:
  //       'The Basecamp Alcove 26H is a hybrid-powered alcove motorhome that blends eco-efficiency with classic comfort. Its spacious layout and full amenity set make it a top pick for families wanting to reduce their footprint without giving up the conveniences of a well-equipped home on wheels.',
  //     form: 'alcove',
  //     length: '7.2m',
  //     width: '2.6m',
  //     height: '3.65m',
  //     tank: '185l',
  //     consumption: '20l/100km',
  //     transmission: 'automatic',
  //     engine: 'hybrid',
  //     amenities: [
  //       'ac',
  //       'bathroom',
  //       'kitchen',
  //       'tv',
  //       'radio',
  //       'refrigerator',
  //       'microwave',
  //       'gas',
  //       'water',
  //     ],
  //     createdAt: '2026-06-26T14:05:05.632Z',
  //     updatedAt: '2026-06-26T14:05:05.632Z',
  //     coverImage:
  //       'https://ac.goit.global/fullstack/career/campers/mighty-class-c-large-mt/mighty-class-c-large-mt-1.jpg',
  //     totalReviews: 2,
  //   },
  // ];

  return (
    <>
      <main>
        <Container className={css.container}>
          <CamperFilter />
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
        </Container>
        <Container className={css.processing}>
          {isLoading && (
            <Modal>
              <Loader
                h2="Loading tracks..."
                p="Please wait while we fetch the best
                travel trucks for you"
              />
            </Modal>
          )}
          {isError && <p>Помилка завантаження: {error.message}</p>}
        </Container>
      </main>
    </>
  );
}
