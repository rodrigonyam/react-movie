import React, { useState, useEffect } from 'react';
import { MovieService } from '../services/movieService';
import { Download } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const Rentals = () => {
  const [rentalMovies, setRentalMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRentalMovies();
  }, []);

  const loadRentalMovies = async () => {
    try {
      const movies = await MovieService.getMovies({ availability: 'rental' });
      setRentalMovies(movies);
    } catch (error) {
      console.error('Error loading rental movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading rental movies...</div>;
  }

  return (
    <div className="container" style={containerStyle}>
      <div style={headerStyle}>
        <div style={headerContentStyle}>
          <Download size={48} color="#e50914" />
          <div>
            <h1 style={titleStyle}>Movie Rentals</h1>
            <p style={subtitleStyle}>
              Rent the latest releases • {rentalMovies.length} titles available
            </p>
          </div>
        </div>
      </div>

      <div style={featuresStyle}>
        <div style={featureStyle}>
          <h3>🆕 Latest Releases</h3>
          <p>Access new movies as they become available</p>
        </div>
        <div style={featureStyle}>
          <h3>⏰ Flexible Duration</h3>
          <p>Choose 24h, 48h, or 7-day rental periods</p>
        </div>
        <div style={featureStyle}>
          <h3>📥 Download & Stream</h3>
          <p>Watch offline or stream online</p>
        </div>
      </div>

      {rentalMovies.length > 0 ? (
        <div className="grid grid-4" style={gridStyle}>
          {rentalMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div style={noMoviesStyle}>
          <p>No rental movies available at the moment.</p>
        </div>
      )}
    </div>
  );
};

const containerStyle = {
  padding: '2rem',
  minHeight: '100vh'
};

const headerStyle = {
  marginBottom: '3rem'
};

const headerContentStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '2rem',
  marginBottom: '2rem'
};

const titleStyle = {
  fontSize: '3rem',
  fontWeight: 'bold',
  marginBottom: '0.5rem',
  background: 'linear-gradient(135deg, #ffffff 0%, #e50914 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
};

const subtitleStyle = {
  fontSize: '1.2rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

const featuresStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '1.5rem',
  marginBottom: '3rem'
};

const featureStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  padding: '2rem',
  borderRadius: '12px',
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.1)'
};

const gridStyle = {
  gap: '2rem'
};

const noMoviesStyle = {
  textAlign: 'center',
  padding: '3rem',
  color: 'rgba(255, 255, 255, 0.6)'
};

export default Rentals;