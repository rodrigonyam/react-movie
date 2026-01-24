import React, { useState, useEffect } from 'react';
import { MovieService } from '../services/movieService';
import { Search, Filter } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedAvailability, setSelectedAvailability] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const genres = ['Action', 'Adventure', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'History', 'Sci-Fi', 'Thriller', 'Biography'];
  const availabilityOptions = [
    { value: 'streaming', label: 'Streaming' },
    { value: 'rental', label: 'Rental' },
    { value: 'theater', label: 'In Theater' }
  ];

  useEffect(() => {
    const handle = setTimeout(() => {
      loadMovies(searchTerm);
    }, 400);

    return () => clearTimeout(handle);
  }, [searchTerm]);

  useEffect(() => {
    applyFilters();
  }, [movies, searchTerm, selectedGenre, selectedAvailability]);

  const loadMovies = async (search = '') => {
    try {
      setLoading(true);
      const movieData = await MovieService.getMovies({ search });
      setMovies(movieData);
      setFilteredMovies(movieData);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...movies];

    // Search filter
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(search) ||
        movie.genre.some(g => g.toLowerCase().includes(search)) ||
        movie.description.toLowerCase().includes(search)
      );
    }

    // Genre filter
    if (selectedGenre) {
      filtered = filtered.filter(movie =>
        movie.genre.includes(selectedGenre)
      );
    }

    // Availability filter
    if (selectedAvailability) {
      filtered = filtered.filter(movie =>
        movie.available[selectedAvailability]
      );
    }

    setFilteredMovies(filtered);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedGenre('');
    setSelectedAvailability('');
  };

  if (loading) {
    return <div className="loading">Loading movies...</div>;
  }

  return (
    <div className="container" style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>All Movies</h1>
        <p style={subtitleStyle}>
          Discover and watch from our collection of {movies.length} movies
        </p>
      </div>

      {/* Search and Filters */}
      <div style={searchSectionStyle}>
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search movies, genres, or descriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="search-icon" size={20} />
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn btn-secondary"
          style={filterToggleStyle}
        >
          <Filter size={16} />
          Filters
          {(selectedGenre || selectedAvailability) && (
            <span style={filterBadgeStyle}>
              {[selectedGenre, selectedAvailability].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div style={filterPanelStyle}>
          <div style={filterRowStyle}>
            <div style={filterGroupStyle}>
              <label style={filterLabelStyle}>Genre</label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                style={filterSelectStyle}
              >
                <option value="">All Genres</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            <div style={filterGroupStyle}>
              <label style={filterLabelStyle}>Availability</label>
              <select
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                style={filterSelectStyle}
              >
                <option value="">All Options</option>
                {availabilityOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={clearFilters}
              className="btn btn-secondary"
              style={clearBtnStyle}
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      <div style={resultsHeaderStyle}>
        <span style={resultsCountStyle}>
          Showing {filteredMovies.length} of {movies.length} movies
        </span>
        {(searchTerm || selectedGenre || selectedAvailability) && (
          <span style={activeFiltersStyle}>
            Active filters: {[
              searchTerm && `"${searchTerm}"`,
              selectedGenre,
              selectedAvailability
            ].filter(Boolean).join(', ')}
          </span>
        )}
      </div>

      {/* Movie Grid */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-4" style={gridStyle}>
          {filteredMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div style={noResultsStyle}>
          <h3>No movies found</h3>
          <p>Try adjusting your search or filter criteria</p>
          <button onClick={clearFilters} className="btn btn-primary">
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

// Styles
const containerStyle = {
  padding: '2rem',
  minHeight: '100vh'
};

const headerStyle = {
  textAlign: 'center',
  marginBottom: '3rem'
};

const titleStyle = {
  fontSize: '3rem',
  fontWeight: 'bold',
  marginBottom: '1rem',
  background: 'linear-gradient(135deg, #ffffff 0%, #e50914 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
};

const subtitleStyle = {
  fontSize: '1.2rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

const searchSectionStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'center',
  marginBottom: '2rem',
  justifyContent: 'center',
  flexWrap: 'wrap'
};

const filterToggleStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  position: 'relative'
};

const filterBadgeStyle = {
  background: '#e50914',
  color: 'white',
  borderRadius: '50%',
  width: '20px',
  height: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.8rem',
  marginLeft: '0.5rem'
};

const filterPanelStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  padding: '2rem',
  borderRadius: '12px',
  marginBottom: '2rem',
  border: '1px solid rgba(255, 255, 255, 0.1)'
};

const filterRowStyle = {
  display: 'flex',
  gap: '2rem',
  alignItems: 'end',
  flexWrap: 'wrap'
};

const filterGroupStyle = {
  flex: 1,
  minWidth: '200px'
};

const filterLabelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  fontWeight: '600',
  color: 'white'
};

const filterSelectStyle = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: '6px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  background: 'rgba(255, 255, 255, 0.05)',
  color: 'white',
  fontSize: '1rem'
};

const clearBtnStyle = {
  minWidth: 'auto',
  padding: '0.75rem 1.5rem'
};

const resultsHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
  flexWrap: 'wrap',
  gap: '1rem'
};

const resultsCountStyle = {
  color: 'rgba(255, 255, 255, 0.8)',
  fontSize: '1.1rem'
};

const activeFiltersStyle = {
  color: '#e50914',
  fontSize: '0.9rem'
};

const gridStyle = {
  gap: '2rem'
};

const noResultsStyle = {
  textAlign: 'center',
  padding: '4rem 2rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

export default Movies;