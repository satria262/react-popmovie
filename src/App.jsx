import { useEffect, useState } from "react";
import StarRating from './StarRating'

const tempMovieData = [
  {
    imdbID: "tt15398776",
    Title: "Oppenheimer",
    Year: "2013",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt1517268",
    Title: "Barbie",
    Year: "2023",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg",
  },
  {
    imdbID: "tt8589698",
    Title: "Teenage Mutant Ninja Turtles: Mutant Mayhem",
    Year: "2023",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYzE4MTllZTktMTIyZS00Yzg1LTg1YzAtMWQwZTZkNjNkODNjXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt15398776",
    title: "Oppenheimer",
    year: "2013",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_SX300.jpg",
    runtime: 180,
    imdbRating: 8.6,
    userRating: 10,
  },
  {
    imdbID: "tt1517268",
    title: "Barbie",
    year: "2023",
    poster:
      "https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg",
    runtime: 114,
    imdbRating: 7.2,
    userRating: 8,
  },
];

  const API_KEY = '8f6e4694';

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

function Logo() {
  return (
    <div className="logo">
      <span role="img">🎫</span>
      <h1>Movie</h1>
    </div>
  );
}

function Search({ query, setQuery }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

function NumResults({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies?.length}</strong> results
    </p>
  );
}

function NavBar({ children  }) {
  return (
      <nav className="nav-bar">
        {children}
      </nav>
  )
}

function MovieItem({ movie, onSelectMovieId }) {
  return (
        <li key={movie.imdbID} onClick={() => onSelectMovieId(movie.imdbID)}>
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
          <h3>{movie.Title}</h3>
          <div>
            <p>
              <span>📅</span>
              <span>{movie.Year}</span>
            </p>
          </div>
        </li>
  )
}

function MovieList({ movies, onSelectMovieId }) {
  return (
        <ul className="list list-movies">
          {movies?.map((movie, index) => (
            <MovieItem key={index} movie={movie} onSelectMovieId={onSelectMovieId}  />
          ))}
        </ul>
  );
}

function WatchedSummary({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating)).toFixed(1);
  const avgUserRating = average(watched.map((movie) => movie.userRating)).toFixed(1);
  const avgRuntime = Math.trunc(average(watched.map((movie) => movie.runtime))).toFixed(1);

  return (
          <div className="summary">
            <h2>Movies you watched</h2>
            <div>
              <p>
                <span>#️⃣</span>
                <span>{watched.length} movies</span>
              </p>
              <p>
                <span>🎬</span>
                <span>{avgImdbRating}</span>
              </p>
              <p>
                <span>🌟</span>
                <span>{avgUserRating}</span>
              </p>
              <p>
                <span>⏳</span>
                <span>{avgRuntime} min</span>
              </p>
            </div>
          </div>
  )
}

function WatchedItem({ movie, onDelete }) {
  return (
          <li key={movie.imdbID}>
            <img src={movie.poster} alt={`${movie.title} poster`} />
            <h3>{movie.title}</h3>
            <div>
              <p>
                <span>🎬</span>
                <span>{movie.imdbRating}</span>
              </p>
              <p>
                <span>🌟</span>
                <span>{movie.userRating}</span>
              </p>
              <p>
                <span>⏳</span>
                <span>{movie.runtime} min</span>
              </p>
              <button className="btn-delete" onClick={() => onDelete(movie.imdbID)}>
                X
              </button>
            </div>
          </li>
  )
}

function WatchedList({ watched, onDelete }) {
  return (
        <>
          <ul className="list">
            {watched.map((movie) => (
              <WatchedItem onDelete={onDelete} key={movie.imdbID} movie={movie} />
            ))}
          </ul>
        </>
  );
}

function BoxMovies({ children }) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  )
}

function Main({ children }) {
  return (
      <main className="main">
        {children}
      </main>
  )
}

function Loader() {
  return (
    <div className="loader">
      <div className="loading-bar">
        <div className="bar"></div>
      </div>
    </div>
  )
}

function Error({ message }) {
  return (
    <div className="error">
      <span>⊙﹏⊙∥</span>{message}
    </div>
  )
}

function MovieDetails({ selectedId, onClosemovie, onAddWatched, watched }) {
  const [movie, setMovie] = useState({});
  const [userRating, setUserRating] = useState(0);
  const [loading, setLoading] = useState(false);
  
  const isWatched = watched?.some((movie) => movie.imdbID === selectedId)
  const rated = watched?.find((movie) => movie.imdbID === selectedId)?.userRating;

  const {
    Title: title,
    Year: year,
    Poster: poster,
    imdbRating,
    Runtime: runtime,
    Plot: plot,
    Genre: genre,
    Actors: actors,
    Director: director,
    Released: released
  } = movie

  const newWatchedMovie = {
    imdbID: selectedId,
    title,
    year,
    poster,
    imdbRating: Number(imdbRating),
    runtime: Number(runtime?.split(' ')?.at(0)),
    userRating: Number(userRating)
  }

  useEffect(() => {
    const getMovieDetails = async () => {
      setLoading(true)
      const response = await fetch(`http://www.omdbapi.com/?apikey=${API_KEY}&i=${selectedId}`);
      const data = await response.json();
      setMovie(data)
      setLoading(false)
    }
    getMovieDetails();
  },[selectedId])

  useEffect(() => {
    if (!title) return
    document.title = `PopMovie | ${title}`
    return () => {document.title = 'PopMovie'}
  }, [title])

  return (
    <div className="details">
    {loading ? (
      <Loader />
    ) : ( 
      <>
          <header>
            <button className="btn-back" onClick={onClosemovie}>&laquo;</button>
            <img src={poster} alt={title} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                <span>📅</span>
                <span>{released}</span>
              </p>
              <p>
                <span>⌛</span>
                <span>{runtime}</span>
              </p>
              <p>
                <span>☀️</span>
                <span>{imdbRating}</span>
              </p>
            </div>
          </header>
          <section>
            <em>{plot}</em>
            <p>Genre: {genre}</p>
            <p>Stared by: {actors}</p>
            <p>Directed by: {director}</p>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating max={10} size={24} color={'#fcc419'} onSetRating={setUserRating}   />
                  <button className="btn-add" onClick={() => {onAddWatched(newWatchedMovie); onClosemovie()}}>+ Add to Watched</button>
                </>
              ) : (
                <span onClick={() => onClosemovie()}>You have already watched this. {rated}/10 </span>
              )}
            </div>
          </section>
      </>
      )
    }
    </div>
  )
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState(tempWatchedData);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState('');
  const [query, setQuery] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  function handleSelectedMovieId(id) {
    setSelectedMovieId((clickedId) => (
      clickedId === id ? null : id
    ))
  }

  function handleCloseMovie() {
    setSelectedMovieId(null)
  }

  function handleAddWatched (movie) {
    setWatched((prev) => [...prev, movie])
  }

  function handleDeleteWatch(id) {
    setWatched((prev) => prev.filter((movie) => movie.imdbID !== id))
  }

  useEffect(() => {
    const constroller = new AbortController();
    async function fetchMovie() {
      try {
        setIsLoading(true)
        const res = await fetch(`http://www.omdbapi.com/?apikey=${API_KEY}&s=${query ? query : 'avatar'}`, {signal: constroller.signal})
        const data = await res.json();
        if (data.Response === "False") throw new Error(data.Error);
        setMovies(data.Search)
        setIsError('')
      } catch(err) {
        if (err.name === 'AbortError') return;
        setIsError(err.message);
      } finally {
        setIsLoading(false)
      }
    }
    fetchMovie()

    return () => {
      constroller.abort()
    }
  }, [query])
  

  return (
    <>
      <NavBar>
        <Logo />
        <Search query={query} setQuery={setQuery} /> 
        <NumResults movies={movies} />   
      </NavBar>
      <Main>
        <BoxMovies>
          {isLoading && <Loader />}
          {isError && <Error message={isError} />}
          {!isLoading && !isError && <MovieList movies={movies} onSelectMovieId={handleSelectedMovieId} />}
        </BoxMovies>
        <BoxMovies>
          {selectedMovieId
          ?
            <MovieDetails selectedId={selectedMovieId} onClosemovie={handleCloseMovie} onAddWatched={handleAddWatched}
            watched={watched} />
          : 
          <>
            <WatchedSummary watched={watched} />
            <WatchedList onDelete={handleDeleteWatch} watched={watched} movies={movies} />
          </>}
        </BoxMovies>
      </Main>
    </>
  );
}
