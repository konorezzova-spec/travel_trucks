'use client';
import { fetchCamperById } from '@/lib/api/clientApi';
import { useQuery } from '@tanstack/react-query';
import css from './CamperPage.module.css';
// import { Camper } from '@/types/camper';

import Container from '@/components/Container/Container';
import CamperDetails from '@/components/CamperDetails/CamperDetails';
import CamperReviews from '@/components/CamperReviews/CamperReviews';
import Book from '@/components/Book/Book';
import Modal from '@/components/Modal/Modal';
import Loader from '@/components/Loader/Loader';

interface CamperClientProps {
  camperId: string;
}

export default function CamperClient({ camperId }: CamperClientProps) {
  const {
    data: camper,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['camper', camperId],
    queryFn: () => fetchCamperById(camperId),
  });

  return (
    <Container className={css.container}>
      {camper && (
        <>
          <CamperDetails camper={camper} />
          <div>
            <CamperReviews />
            <Book />
          </div>
        </>
      )}
      {isLoading && (
        <Modal>
          <Loader h2="Loading..." p="Please wait." />
        </Modal>
      )}
      {isError && <p>Помилка завантаження: {error.message}</p>}
    </Container>
  );
}

// const camper: Camper = {
//   id: 'cmqv06hzn004hyyxtjyv3y6nl',
//   name: 'Alpine Roamer S1',
//   price: 11000,
//   rating: 4.5,
//   location: 'Ukraine, Kyiv',
//   description:
//     'The Alpine Roamer S1 is a refined semi-integrated motorhome that strikes the perfect balance between a compact cab and a spacious living area. Designed for couples or small families, it combines a modern diesel engine with a well-thought-out interior, making every journey as comfortable as it is memorable.',
//   form: 'semi_integrated',
//   length: '6.8m',
//   width: '2.3m',
//   height: '3.2m',
//   tank: '160l',
//   consumption: '22l/100km',
//   transmission: 'automatic',
//   engine: 'diesel',
//   amenities: ['ac', 'bathroom', 'kitchen', 'radio', 'refrigerator', 'water'],
//   createdAt: '2026-06-26T14:05:05.555Z',
//   updatedAt: '2026-06-26T14:05:05.555Z',
//   coverImage:
//     'https://ac.goit.global/fullstack/career/campers/cruise-america-c-21/cruise-america-c-21-1.jpg',
//   totalReviews: 2,
// };
