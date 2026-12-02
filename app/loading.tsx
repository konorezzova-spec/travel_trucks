import Loader from '@/components/Loader/Loader';
import Modal from '@/components/Modal/Modal';

export default function Loading() {
  return (
    <Modal>
      <Loader
        h2="Loading tracks..."
        p="Please wait while we fetch the best
                travel trucks for you"
      />
    </Modal>
  );
}
