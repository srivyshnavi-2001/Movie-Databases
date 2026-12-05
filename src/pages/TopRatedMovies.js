import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useSearchParams} from 'react-router-dom'
import {
  fetchTopRatedMovies,
  clearSelectedMovie,
} from '../features/movies/moviesSlice'
import {selectTopRatedMovies} from '../features/movies/moviesSelectors'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const TopRatedMovies = () => {
  const dispatch = useDispatch()
  const {results, page, totalPages, status, error} = useSelector(
    selectTopRatedMovies,
  )
  const [searchParams, setSearchParams] = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1

  useEffect(() => {
    dispatch(clearSelectedMovie())
    dispatch(fetchTopRatedMovies(currentPage))
  }, [dispatch, currentPage])

  const handlePageChange = newPage => {
    setSearchParams({page: String(newPage)})
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <main className="page">
      <h1>Top Rated Movies</h1>

      {status === 'loading' && <Loader />}
      {status === 'failed' && <ErrorMessage message={error} />}

      {status === 'succeeded' && (
        <>
          <MovieGrid movies={results} />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </main>
  )
}

export default TopRatedMovies
