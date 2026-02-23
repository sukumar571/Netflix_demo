/**
 * MovieDetail.jsx - Detailed movie information page
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovieDetails = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await getMovieDetails(id);
        
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found');
        }
      } catch (err) {
        setError('Failed to load movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadMovieDetails();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="movie-detail-page">
        <div className="container">
          <button className="back-btn" onClick={handleBack}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
            Back
          </button>
          <ErrorMessage message={error} onRetry={() => window.location.reload()} />
        </div>
      </div>
    );
  }

  // Handle missing poster
  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/400x600/2a2a2a/ffffff?text=No+Poster';

  return (
    <div className="movie-detail-page">
      <div className="movie-detail-backdrop">
        <div className="backdrop-gradient"></div>
      </div>
      
      <div className="container">
        <button className="back-btn" onClick={handleBack}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          Back
        </button>

        <div className="movie-detail-content">
          <div className="movie-poster">
            <img 
              src={posterUrl} 
              alt={movie.Title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600/2a2a2a/ffffff?text=No+Poster';
              }}
            />
          </div>

          <div className="movie-info">
            <h1 className="movie-detail-title">{movie.Title}</h1>
            
            <div className="movie-meta">
              <span className="movie-year">{movie.Year}</span>
              <span className="movie-rated">{movie.Rated}</span>
              <span className="movie-runtime">{movie.Runtime}</span>
            </div>

            <div className="movie-rating">
              <div className="rating-badge">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
                <span>{movie.imdbRating}</span>
              </div>
              <span className="rating-source">IMDb Rating</span>
            </div>

            <div className="movie-genres">
              {movie.Genre?.split(', ').map((genre, index) => (
                <span key={index} className="genre-tag">{genre}</span>
              ))}
            </div>

            <p className="movie-plot">{movie.Plot}</p>

            <div className="movie-details-list">
              {movie.Director && movie.Director !== 'N/A' && (
                <div className="detail-item">
                  <span className="detail-label">Director:</span>
                  <span className="detail-value">{movie.Director}</span>
                </div>
              )}
              
              {movie.Actors && movie.Actors !== 'N/A' && (
                <div className="detail-item">
                  <span className="detail-label">Cast:</span>
                  <span className="detail-value">{movie.Actors}</span>
                </div>
              )}
              
              {movie.Writer && movie.Writer !== 'N/A' && (
                <div className="detail-item">
                  <span className="detail-label">Writers:</span>
                  <span className="detail-value">{movie.Writer}</span>
                </div>
              )}
              
              {movie.Language && movie.Language !== 'N/A' && (
                <div className="detail-item">
                  <span className="detail-label">Language:</span>
                  <span className="detail-value">{movie.Language}</span>
                </div>
              )}
              
              {movie.Country && movie.Country !== 'N/A' && (
                <div className="detail-item">
                  <span className="detail-label">Country:</span>
                  <span className="detail-value">{movie.Country}</span>
                </div>
              )}
              
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="detail-item">
                  <span className="detail-label">Awards:</span>
                  <span className="detail-value">{movie.Awards}</span>
                </div>
              )}
            </div>

            <div className="movie-actions">
              <button className="play-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                Play
              </button>
              <button className="add-list-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                My List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
