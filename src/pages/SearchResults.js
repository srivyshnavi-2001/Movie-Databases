import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useSearchParams} from 'react-router-dom'
import {
  fetchSearchResults,
  clearSelectedMovie,
} from '../features/movies/moviesSlice'
import {selectSearchState} from '../features/movies/moviesSelectors'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const SearchResults = () => {
  const dispatch = useDispatch()
  const {results, page, totalPages, status, error} = useSelector(
    selectSearchState,
  )
  const [searchParams, setSearchParams] = useSearchParams()

  const currentQuery = searchParams.get('query') || ''
  const currentPage = Number(searchParams.get('page')) || 1

  useEffect(() => {
    dispatch(clearSelectedMovie())

    if (currentQuery) {
      dispatch(fetchSearchResults({query: currentQuery, page: currentPage}))
    }
  }, [dispatch, currentQuery, currentPage])

  const handlePageChange = newPage => {
    setSearchParams({query: currentQuery, page: String(newPage)})
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  if (!currentQuery) {
    return (
      <main className="page">
        <h1>Search Movies</h1>
        <p className="empty-message">
          Enter a movie name in the navbar to search.
        </p>
      </main>
    )
  }

  return (
    <main className="page">
      <h1>Search Results for “{currentQuery}”</h1>

      {status === 'loading' && <Loader />}
      {status === 'failed' && <ErrorMessage message={error} />}

      {status === 'succeeded' && results.length === 0 && (
        <p className="empty-message">No movies found. Try another search.</p>
      )}

      {status === 'succeeded' && results.length > 0 && (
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

export default SearchResults
