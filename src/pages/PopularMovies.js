import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useSearchParams} from 'react-router-dom'
import {
  fetchPopularMovies,
  clearSelectedMovie,
} from '../features/movies/moviesSlice'
import {selectPopularMovies} from '../features/movies/moviesSelectors'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const PopularMovies = () => {
  const dispatch = useDispatch()
  const {results, page, totalPages, status, error} =
    useSelector(selectPopularMovies)
  const [searchParams, setSearchParams] = useSearchParams()
  const currentPage = Number(searchParams.get('page')) || 1

  useEffect(() => {
    dispatch(clearSelectedMovie())
    dispatch(fetchPopularMovies(currentPage))
  }, [dispatch, currentPage])

  const handlePageChange = newPage => {
    setSearchParams({page: String(newPage)})
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <main className='page'>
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

export default PopularMovies
