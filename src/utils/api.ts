import axios, { type CancelTokenSource } from 'axios';
import type { AnimeSearchResponse } from '../types/anime';

const BASE_URL = 'https://api.jikan.moe/v4';

const api = axios.create({
  baseURL: BASE_URL,
});

let cancelToken: CancelTokenSource | null = null;

export const searchAnime = async (query: string, page: number = 1): Promise<AnimeSearchResponse> => {
  if (cancelToken) {
    cancelToken.cancel('Operation canceled due to new request.');
  }

  cancelToken = axios.CancelToken.source();

  try {
    const response = await api.get('/anime', {
      params: {
        q: query,
        page,
        limit: 24,
      },
      cancelToken: cancelToken.token,
    });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      throw new Error('Request canceled');
    }
    throw error;
  }
};

export const getAnimeById = async (id: number) => {
  const response = await api.get(`/anime/${id}`);
  return response.data;
};