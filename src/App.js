import {Provider} from 'react-redux'
import {Routes, Route} from 'react-router-dom'
import store from './app/store'
import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import MovieDetails from './pages/MovieDetails'
import SearchResults from './pages/SearchResults'
import './App.css'

const App = () => (
  <Provider store={store}>
    <Navbar />

    <Routes>
      <Route path="/" element={<PopularMovies />} />
      <Route path="/top-rated" element={<TopRatedMovies />} />
      <Route path="/upcoming" element={<UpcomingMovies />} />
      <Route path="/movie/:movieId" element={<MovieDetails />} />
      <Route path="/search" element={<SearchResults />} />
    </Routes>
  </Provider>
)

export default App
