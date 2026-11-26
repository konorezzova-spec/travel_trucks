import { NextRequest, NextResponse } from 'next/server';
import { api } from '../api';
import { isAxiosError } from 'axios';
import { logErrorResponse } from '../_utils/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const page = Number(searchParams.get('page') ?? 1);
    const perPage = Number(searchParams.get('perPage') ?? 4);

    const location = searchParams.get('locations') ?? undefined;
    const forms = searchParams.get('forms') ?? undefined;
    const transmissions = searchParams.get('transmissions') ?? undefined;
    const engins = searchParams.get('engins') ?? undefined;

    const res = await api.get('/campers', {
      params: {
        page,
        perPage,
        location,
        forms,
        transmissions,
        engins,
      },
    });

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);
      return NextResponse.json(
        { error: error.message, response: error.response?.data },
        { status: error.response?.status ?? 500 }
      );
    }
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
