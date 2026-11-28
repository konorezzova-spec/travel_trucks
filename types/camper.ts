export interface Camper {
  id: string;
  name: string;
  price: number;
  rating: number;
  totalReviews: number;
  location: string;
  description: string;
  form: 'alcove' | 'panel_van' | 'integrated' | 'semi_integrated';
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: 'automatic' | 'manual';
  engine: 'diesel' | 'petrol' | 'hybrid' | 'electric';
  amenities: (
    'ac' | 'bathroom' | 'kitchen' | 'tv' | 'radio' | 'refrigerator' | 'microwave' | 'gas' | 'water'
  )[];
  createdAt: string;
  updatedAt: string;
  coverImage: string;
  gallery: Gallery;
}

export interface CamperListHttpResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: Camper[];
}

interface Picture {
  id: string;
  camperId: string;
  thumb: string;
  original: string;
  order: number;
}

export type Gallery = Picture[];

export type CamperIdHttpResponse = Camper;
