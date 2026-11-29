'use client';

import Container from '@/components/Container/Container';
import { useRouter } from 'next/navigation';

export default function Error({ reset }: { reset: () => void }) {
  const router = useRouter();

  return (
    <Container>
      <h1>Something went wrong</h1>
      <p>An unexpected error occurred.</p>

      <button onClick={reset}>Try again</button>
      <button onClick={() => router.push('/')}>Go to homepage</button>
    </Container>
  );
}
