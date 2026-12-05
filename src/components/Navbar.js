import {useState} from 'react'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const {pathname} = useLocation()

  const handleSearch = event => {
    event.preventDefault()

    const query = searchTerm.trim()

    if (!query) return

    navigate(`/search?query=${encodeURIComponent(query)}&page=1`)
    setSearchTerm('')
  }

  const isActive = route =>
    route === '/' ? pathname === '/' : pathname.startsWith(route)

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <h1 className="brand-title">movieDB</h1>
        </Link>

        <nav className="nav-links" aria-label="Movie categories">
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            <h2 className="nav-title">Popular</h2>
          </Link>

          <Link
            to="/top-rated"
            className={isActive('/top-rated') ? 'active' : ''}
          >
            <h2 className="nav-title">Top Rated</h2>
          </Link>

          <Link
            to="/upcoming"
            className={isActive('/upcoming') ? 'active' : ''}
          >
            <h2 className="nav-title">Upcoming</h2>
          </Link>
        </nav>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies..."
            aria-label="Search movies"
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>
      </div>
    </header>
  )
}

export default Navbar
