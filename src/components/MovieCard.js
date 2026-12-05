import {useNavigate} from 'react-router-dom'
import {getImageUrl} from '../services/tmdbApi'
import './MovieCard.css'

const MovieCard = ({movie}) => {
  const navigate = useNavigate()

  const rating =
    typeof movie.vote_average === 'number'
      ? movie.vote_average.toFixed(1)
      : 'N/A'

  return (
    <article className="movie-card">
      <img
        src={getImageUrl(movie.poster_path)}
        alt={movie.title}
        loading="lazy"
      />

      <div className="movie-card-content">
        <h3 title={movie.title}>{movie.title}</h3>

        <p>
          <span className="rating">★ {rating}</span>
        </p>

        <button
          type="button"
          className="details-button"
          onClick={() => navigate(`/movie/${movie.id}`)}
        >
          View Details
        </button>
      </div>
    </article>
  )
}

export default MovieCard
