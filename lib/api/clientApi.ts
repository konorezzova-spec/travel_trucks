import { CamperIdHttpResponse, CamperListHttpResponse } from '@/types/camper';
import { nextServer } from './api';

export interface FetchCamperParams {
  page: number;
  perPage: number;
  location?: string;
  form?: string;
  transmission?: string;
  engine?: string;
}

export const fetchCamper = async (
  fetchParams: FetchCamperParams
): Promise<CamperListHttpResponse> => {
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
  });

  return data;
};

export const fetchCamperById = async (id: string): Promise<CamperIdHttpResponse> => {
  const { data } = await nextServer.get<CamperIdHttpResponse>(`/campers/${id}`);

  return data;
};
