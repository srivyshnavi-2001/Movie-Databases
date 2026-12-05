import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {useParams} from 'react-router-dom'
import {
  fetchMovieDetails,
  clearSelectedMovie,
} from '../features/movies/moviesSlice'
import {selectSelectedMovie} from '../features/movies/moviesSelectors'
import {getImageUrl} from '../services/tmdbApi'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import './MovieDetails.css'

const MovieDetails = () => {
  const {movieId} = useParams()
  const dispatch = useDispatch()
  const {details, cast, status, error} = useSelector(selectSelectedMovie)

  useEffect(() => {
    dispatch(fetchMovieDetails(movieId))

    return () => {
      dispatch(clearSelectedMovie())
    }
  }, [dispatch, movieId])

  if (status === 'loading') return <Loader />
  if (status === 'failed') return <ErrorMessage message={error} />
  if (!details) return null

  const runtime = details.runtime
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
    : 'Not available'

  return (
    <main className="page movie-details-page">
      <section className="movie-hero">
        <img
          src={getImageUrl(details.poster_path)}
          alt={details.title}
          className="movie-poster"
        />

        <div className="movie-information">
          <h1>{details.title}</h1>
          <p className="meta">
            <span>★ {details.vote_average?.toFixed(1) || 'N/A'}</span>
            <span>{runtime}</span>
            <span>{details.release_date || 'Release date unavailable'}</span>
          </p>

          <div className="genres">
            {details.genres?.map(genre => (
              <span key={genre.id}>{genre.name}</span>
            ))}
          </div>

          <h2>Overview</h2>
          <p>{details.overview || 'No overview available.'}</p>
        </div>
      </section>

      <section className="cast-section">
        <h2>Cast</h2>

        {cast.length === 0 ? (
          <p className="empty-message">No cast information available.</p>
        ) : (
          <div className="cast-grid">
            {cast.map(member => (
              <article key={member.credit_id} className="cast-card">
                <img
                  src={getImageUrl(member.profile_path)}
                  alt={member.original_name}
                  loading="lazy"
                />
                <h3>{member.original_name}</h3>
                <p>{member.character || 'Unknown role'}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default MovieDetails
