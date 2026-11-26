import { cookies } from 'next/headers';
import { nextServer } from './api';
import { FetchCamperParams } from './clientApi';
import { CamperListHttpResponse } from '@/types/camper';

export const fetchCampers = async (
  fetchParams: FetchCamperParams
): Promise<CamperListHttpResponse> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<CamperListHttpResponse>('/campers', {
    params: fetchParams,
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return data;
};
