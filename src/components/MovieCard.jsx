/**
 * MovieCard Component
 * 
 * Displays a single movie with poster, title, and year.
 * Clicking on the card navigates to the movie detail page.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  // Handle missing poster images
  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/300x450/2a2a2a/ffffff?text=No+Poster';

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-card-image">
        <img 
          src={posterUrl} 
          alt={movie.Title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450/2a2a2a/ffffff?text=No+Poster';
          }}
        />
        <div className="movie-card-overlay">
          <div className="play-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
