/* eslint no-param-reassign: ["error",{ "props": false}] */

import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'
import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
  getMovieDetails,
  getMovieCast,
} from '../../services/tmdbApi'

const initialState = {
  popular: {
    results: [],
    page: 1,
    totalPages: 1,
    status: 'idle',
    error: null,
  },
  topRated: {
    results: [],
    page: 1,
    totalPages: 1,
    status: 'idle',
    error: null,
  },
  upcoming: {
    results: [],
    page: 1,
    totalPages: 1,
    status: 'idle',
    error: null,
  },
  search: {
    query: '',
    results: [],
    page: 1,
    totalPages: 1,
    status: 'idle',
    error: null,
  },
  selectedMovie: {
    details: null,
    cast: [],
    status: 'idle',
    error: null,
  },
}

export const fetchPopularMovies = createAsyncThunk(
  'movies/fetchPopularMovies',
  async page => getPopularMovies(page),
)

export const fetchTopRatedMovies = createAsyncThunk(
  'movies/fetchTopRatedMovies',
  async page => getTopRatedMovies(page),
)

export const fetchUpcomingMovies = createAsyncThunk(
  'movies/fetchUpcomingMovies',
  async page => getUpcomingMovies(page),
)

export const fetchSearchResults = createAsyncThunk(
  'movies/fetchSearchResults',
  async ({query, page}) => searchMovies(query, page),
)

export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchMovieDetails',
  async movieId => {
    const [details, castResponse] = await Promise.all([
      getMovieDetails(movieId),
      getMovieCast(movieId),
    ])

    return {
      details,
      cast: castResponse.cast.slice(0, 18),
    }
  },
)

const createListHandlers = key => ({
  pending: state => {
    state[key].status = 'loading'
    state[key].error = null
  },
  fulfilled: (state, action) => {
    state[key].status = 'succeeded'
    state[key].results = action.payload.results
    state[key].page = action.payload.page
    state[key].totalPages = Math.min(action.payload.total_pages, 500)
  },
  rejected: (state, action) => {
    state[key].status = 'failed'
    state[key].error = action.error.message
  },
})

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearSelectedMovie: state => {
      state.selectedMovie = initialState.selectedMovie
    },
  },
  extraReducers: builder => {
    builder
      .addCase(
        fetchPopularMovies.pending,
        createListHandlers('popular').pending,
      )
      .addCase(
        fetchPopularMovies.fulfilled,
        createListHandlers('popular').fulfilled,
      )
      .addCase(
        fetchPopularMovies.rejected,
        createListHandlers('popular').rejected,
      )

      .addCase(
        fetchTopRatedMovies.pending,
        createListHandlers('topRated').pending,
      )
      .addCase(
        fetchTopRatedMovies.fulfilled,
        createListHandlers('topRated').fulfilled,
      )
      .addCase(
        fetchTopRatedMovies.rejected,
        createListHandlers('topRated').rejected,
      )

      .addCase(
        fetchUpcomingMovies.pending,
        createListHandlers('upcoming').pending,
      )
      .addCase(
        fetchUpcomingMovies.fulfilled,
        createListHandlers('upcoming').fulfilled,
      )
      .addCase(
        fetchUpcomingMovies.rejected,
        createListHandlers('upcoming').rejected,
      )

      .addCase(fetchSearchResults.pending, state => {
        state.search.status = 'loading'
        state.search.error = null
      })
      .addCase(fetchSearchResults.fulfilled, (state, action) => {
        state.search.status = 'succeeded'
        state.search.results = action.payload.results
        state.search.page = action.payload.page
        state.search.totalPages = Math.min(action.payload.total_pages, 500)
      })
      .addCase(fetchSearchResults.rejected, (state, action) => {
        state.search.status = 'failed'
        state.search.error = action.error.message
      })

      .addCase(fetchMovieDetails.pending, state => {
        state.selectedMovie.status = 'loading'
        state.selectedMovie.error = null
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie.status = 'succeeded'
        state.selectedMovie.details = action.payload.details
        state.selectedMovie.cast = action.payload.cast
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.selectedMovie.status = 'failed'
        state.selectedMovie.error = action.error.message
      })
  },
})

export const {clearSelectedMovie} = moviesSlice.actions

export default moviesSlice.reducer
