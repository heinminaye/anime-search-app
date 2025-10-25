import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { SearchState } from '../types/anime';
import { searchAnime } from '../utils/api';

export const searchAnimeAsync = createAsyncThunk(
  'search/searchAnime',
  async ({ query, page = 1 }: { query: string; page?: number }) => {
    const response = await searchAnime(query, page);
    return response;
  }
);

const initialState: SearchState = {
  query: '',
  results: [],
  loading: false,
  error: null,
  pagination: {
    currentPage: 1,
    hasNextPage: false,
    lastVisiblePage: 0,
    total: 0,
  },
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    clearResults: (state) => {
      state.results = [];
      state.pagination = initialState.pagination;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchAnimeAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchAnimeAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.data;
        state.pagination = {
          currentPage: action.payload.pagination.current_page,
          hasNextPage: action.payload.pagination.has_next_page,
          lastVisiblePage: action.payload.pagination.last_visible_page,
          total: action.payload.pagination.items.total,
        };
      })
      .addCase(searchAnimeAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to search anime';
      });
  },
});

export const { setQuery, clearResults } = searchSlice.actions;
export default searchSlice.reducer;