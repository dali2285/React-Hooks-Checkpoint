import { useState } from "react";
import "./App.css";
import AddMovie from "./components/AddMovie";
import Filter from "./components/Filter";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import initialMovies from "./movies";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleMovieSelect = (movie) => {
    setSelectedMovie(movie);
  };

  const handleBackHome = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="App">
      <h1 className="app-title">Movie Theater</h1>
      {selectedMovie ? (
        <MovieDetail movie={selectedMovie} onBack={handleBackHome} />
      ) : (
        <>
          <div className="filter-section">
            <Filter
              titleFilter={titleFilter}
              setTitleFilter={setTitleFilter}
              ratingFilter={ratingFilter}
              setRatingFilter={setRatingFilter}
            />
          </div>
          <div className="add-movie-section">
            <AddMovie movies={movies} setMovies={setMovies} />
          </div>
          <div className="movie-list-section">
            <MovieList
              movies={movies}
              titleFilter={titleFilter}
              ratingFilter={ratingFilter}
              onMovieSelect={handleMovieSelect}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;