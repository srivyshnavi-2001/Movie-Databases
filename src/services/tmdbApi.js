const API_KEY = process.env.REACT_APP_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

const buildUrl = (path, params = {}) => {
  const searchParams = new URLSearchParams({
    api_key: API_KEY,
    language: 'en-US',
    ...params,
  })

  return `${BASE_URL}${path}?${searchParams.toString()}`
}

const fetchFromTmdb = async (path, params = {}) => {
  if (!API_KEY || API_KEY === 'your_actual_api_key') {
    throw new Error(
      'API key is missing. Check the root .env file and restart the server.',
    )
  }

  const response = await fetch(buildUrl(path, params))
  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${
        data.status_message || 'Unable to fetch movies'
      }`,
    )
  }

  return data
}

export const getPopularMovies = (page = 1) =>
  fetchFromTmdb('/movie/popular', {
    page: String(page),
  })

export const getTopRatedMovies = (page = 1) =>
  fetchFromTmdb('/movie/top_rated', {
    page: String(page),
  })

export const getUpcomingMovies = (page = 1) =>
  fetchFromTmdb('/movie/upcoming', {
    page: String(page),
  })

export const searchMovies = (query, page = 1) => {
  const searchQuery = query.trim()

  if (!searchQuery) {
    throw new Error('Please enter a movie name.')
  }

  return fetchFromTmdb('/search/movie', {
    query: searchQuery,
    page: String(page),
    include_adult: 'false',
  })
}

export const getMovieDetails = movieId => fetchFromTmdb(`/movie/${movieId}`)

export const getMovieCast = movieId =>
  fetchFromTmdb(`/movie/${movieId}/credits`)

export const getImageUrl = path =>
  path ? `${IMAGE_BASE_URL}${path}` : '/no-image.png'
