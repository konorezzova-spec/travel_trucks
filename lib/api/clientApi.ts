import { CamperIdHttpResponse, CamperListHttpResponse } from '@/types/camper';
import { nextServer } from './api';
import { Reviews } from '@/types/reviews';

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

export const fetchReviews = async (id: string): Promise<Reviews> => {
  const { data } = await nextServer.get(`/campers/${id}/reviews`);
  return data;
};

interface BookingRequest {
  name: string;
  email: string;
}
export interface BookingResponse {
  message: string;
}

export const BookCamper = async (id: string, body: BookingRequest): Promise<BookingResponse> => {
  const { data } = await nextServer.post(`/campers/${id}/booking-requests`, body);

  return data;
};
