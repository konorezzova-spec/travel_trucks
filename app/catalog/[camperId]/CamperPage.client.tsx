'use client';
import { fetchCamperById } from '@/lib/api/clientApi';
import { useQuery } from '@tanstack/react-query';
import css from './CamperPage.module.css';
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
  } = useQuery({
    queryKey: ['camper', camperId],
    queryFn: () => fetchCamperById(camperId),
  });

  return (
    <Container className={css.container}>
      {camper && (
        <>
          <CamperDetails camper={camper} />
          <div className={css.reviews}>
            <h2>Reviews</h2>
            <div className={css.bottom_wrapper}>
              <CamperReviews camperId={camperId} />
              <Book camperId={camperId} />
            </div>
          </div>
        </>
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
      {isError && <p>Failed to load camper</p>}
    </Container>
  );
}
