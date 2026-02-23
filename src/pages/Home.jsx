/**
 * Home.jsx - Main movie browsing page with search functionality
 */

import React, { useState, useRef } from 'react';
import { fetchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [displayTitle, setDisplayTitle] = useState('Popular on Netflix');

  // Load movies function - defined as ref to avoid dependency issues
  const loadMoviesRef = useRef(async (term) => {
    if (!term) return;
    
    try {
      const data = await fetchMovies(term);
      
      if (data.Response === 'True') {
        setMovies(data.Search);
        setDisplayTitle(`Results for "${term}"`);
        setError(null);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
        setDisplayTitle(`Results for "${term}"`);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  });

  const handleSearch = (term) => {
    const searchValue = term.trim();
    setSearchTerm(searchValue);
    setLoading(true);
    if (searchValue) {
      loadMoviesRef.current(searchValue);
    } else {
      setMovies([]);
      setDisplayTitle('Popular on Netflix');
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Unlimited movies, TV shows, and more</h1>
          <p className="hero-subtitle">Watch anywhere. Cancel anytime.</p>
          <SearchBar onSearch={handleSearch} initialValue="" />
        </div>
        <div className="hero-gradient"></div>
      </div>

      {/* Movies Section */}
      <div className="movies-section">
        <div className="container">
          <h2 className="section-title">
            {displayTitle}
          </h2>

          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage 
              message={error} 
              onRetry={() => {
                setLoading(true);
                loadMoviesRef.current(searchTerm);
              }} 
            />
          ) : (
            <div className="movies-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
