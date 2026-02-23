/**
 * Services Layer
 * 
 * This folder contains all API-related logic and external service integrations.
 * Centralizing API calls makes the codebase more maintainable and allows for
 * easy configuration changes (like base URLs, headers, interceptors).
 * 
 * api.js - OMDB API configuration and movie-related API calls
 */

import axios from 'axios';

// OMDB API Configuration
const API_KEY = '55bb08a1';
const BASE_URL = 'https://www.omdbapi.com/';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    apikey: API_KEY
  }
});

/**
 * Search movies by title
 * @param {string} searchTerm - Movie title to search for
 * @param {number} page - Page number for pagination
 * @returns {Promise} - Search results
 */
export const searchMovies = async (searchTerm, page = 1) => {
  try {
    const response = await apiClient.get('/', {
      params: {
        s: searchTerm,
        page: page
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

/**
 * Get detailed movie information by IMDB ID
 * @param {string} imdbID - IMDB ID of the movie
 * @returns {Promise} - Movie details
 */
export const getMovieDetails = async (imdbID) => {
  try {
    const response = await apiClient.get('/', {
      params: {
        i: imdbID,
        plot: 'full'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

/**
 * Get movies by search term with debouncing support
 * @param {string} searchTerm - Movie title to search for
 * @returns {Promise} - Search results
 */
export const fetchMovies = async (searchTerm = 'Avengers') => {
  try {
    const response = await apiClient.get('/', {
      params: {
        s: searchTerm
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

export default apiClient;
