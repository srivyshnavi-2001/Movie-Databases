import MovieCard from './MovieCard'
import './MovieGrid.css'

const MovieGrid = ({movies}) => (
  <section className="movie-grid">
    {movies.map(movie => (
      <MovieCard key={movie.id} movie={movie} />
    ))}
  </section>
)

export default MovieGrid
