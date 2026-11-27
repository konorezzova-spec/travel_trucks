import { fetchCamperById } from '@/lib/api/serverApi';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { Metadata } from 'next';
import CamperClient from './CamperPage.client';

const SITE_URL = process.env.SITE_URL;
if (!SITE_URL) {
  throw new Error('SITE_URL is not defined in the environment variables');
}

interface CamperPageProps {
  params: Promise<{ camperId: string }>;
}

// export async function generateMetadata({ params }: CamperPageProps): Promise<Metadata> {
//   const { camperId } = await params;

//   const camper = await fetchCamperById(camperId);
//   const title = camper.name;
//   const description = camper.description;
//   const img = camper.gallery[0].thumb;
//   return {
//     title: title,
//     description: description,
//     openGraph: {
//       title: title,
//       description: description,
//       url: `${SITE_URL}/${camperId}`,
//       images: [
//         {
//           url: img,
//           width: 1200,
//           height: 630,
//           alt: title,
//         },
//       ],
//     },
//   };
// }

export default async function CamperPage({ params }: CamperPageProps) {
  const { camperId } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['camper', camperId],
    queryFn: () => fetchCamperById(camperId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CamperClient camperId={camperId} />
    </HydrationBoundary>
  );
}
