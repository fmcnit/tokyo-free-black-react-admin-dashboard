import axios, { AxiosError } from 'axios';
import { handleGetAccessToken } from './auth';

const BASE_URL = 'http://localhost:8000/api/v1';

type ApiErrorResponse = {
  detail?: string;
  error?: string;
};

type ApiResponse<T> = {
  data: T | null;
  detail: string;
};

export const useApi = async <TypeDataResponse>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data?: object,
  withAuth: boolean = true
): Promise<ApiResponse<TypeDataResponse>> => {
  const access_token = handleGetAccessToken();

  const headers: Record<string, string> = {};

  if (withAuth && access_token) {
    headers['Authorization'] = `Bearer ${access_token}`;
  }

  try {
    const request = await axios<TypeDataResponse>({
      url: `${BASE_URL}/${endpoint}`,
      method,
      data: method !== 'GET' ? data : undefined,
      params: method === 'GET' ? data : undefined,
      headers
    });

    return {
      data: request.data,
      detail: ''
    };
  } catch (e) {
    const error = e as AxiosError<ApiErrorResponse>;

    return {
      data: null,
      detail:
        error.response?.data?.detail ||
        error.response?.data?.error ||
        error.message
    };
  }
};
