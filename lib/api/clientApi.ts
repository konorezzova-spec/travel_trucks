import { CamperListHttpResponse } from '@/types/camper';
import { nextServer } from './api';

export interface FetchCamperParams {
  page: number;
  perPage: number;
  location?: string;
  forms?: string;
  transmissions?: string;
  engines?: string;
}

export const fetchCamper = async (
  fetchParams: FetchCamperParams
): Promise<CamperListHttpResponse> => {
  const { data } = await nextServer.get<CamperListHttpResponse>('/campers', {
    params: fetchParams,
  });

  return data;
};
