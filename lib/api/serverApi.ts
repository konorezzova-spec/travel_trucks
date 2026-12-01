import { cookies } from 'next/headers';
import { nextServer } from './api';
import type { FetchCamperParams } from './clientApi';
import { Camper, CamperListHttpResponse } from '@/types/camper';
import { Filters } from '@/types/filters';

export const fetchCampers = async (
  fetchParams: FetchCamperParams
): Promise<CamperListHttpResponse> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<CamperListHttpResponse>('/campers', {
    params: {
      page: fetchParams.page,
      perPage: fetchParams.perPage,
      ...(fetchParams.location && { location: fetchParams.location }),
      ...(fetchParams.form && { form: fetchParams.form }),
      ...(fetchParams.transmission && {
        transmission: fetchParams.transmission,
      }),
      ...(fetchParams.engine && { engine: fetchParams.engine }),
    },
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return data;
};

//Це дозволить повторно використати результат однакового виклику під час одного серверного рендерингу.
import { cache } from 'react';

export const fetchCamperById = cache(async (id: string): Promise<Camper> => {
  const cookieStore = await cookies();

  const { data } = await nextServer.get<Camper>(`/campers/${id}`, {
    headers: { Cookie: cookieStore.toString() },
  });

  return data;
});

export const fetchFilters = async (): Promise<Filters> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<Filters>('/campers/filters', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
