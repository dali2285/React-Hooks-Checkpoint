import React from 'react'

const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      className="movie-card"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick();
        }
      }}
    >
        <h2 className="movie-title">{movie.title}</h2>
        <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
        <p className="movie-description">{movie.description}</p>
        <p className="movie-rating">Rating: {movie.rating}</p>
    </div>
  )
}

export default MovieCard