import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useSearchParams} from 'react-router-dom'
import {
  fetchUpcomingMovies,
  clearSelectedMovie,
} from '../features/movies/moviesSlice'
import {selectUpcomingMovies} from '../features/movies/moviesSelectors'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const UpcomingMovies = () => {
  const dispatch = useDispatch()
  const {results, page, totalPages, status, error} =
    useSelector(selectUpcomingMovies)
  const [searchParams, setSearchParams] = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1

  useEffect(() => {
    dispatch(clearSelectedMovie())
    dispatch(fetchUpcomingMovies(currentPage))
  }, [dispatch, currentPage])

  const handlePageChange = newPage => {
    setSearchParams({page: String(newPage)})
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <main className='page'>
      <h1>Upcoming Movies</h1>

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

export default UpcomingMovies
