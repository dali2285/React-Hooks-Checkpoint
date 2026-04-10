import React from "react";

const MovieDetail = ({ movie, onBack }) => {
  return (
    <div className="movie-detail-page">
      <button className="back-button" onClick={onBack}>
        ← Back to Home
      </button>
      <div className="movie-detail">
        <h2 className="detail-title">{movie.title}</h2>
        <img src={movie.posterURL} alt={movie.title} className="detail-poster" />
        <p className="detail-description">{movie.description}</p>
        <p className="movie-rating">Rating: {movie.rating}</p>
        <div className="movie-trailer-container">
          <iframe
            className="movie-trailer"
            src={movie.trailerEmbedUrl}
            title={`${movie.title} Trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
