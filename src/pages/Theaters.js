import React, { useState, useEffect } from 'react';
import { MovieService } from '../services/movieService';
import { MapPin } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const Theaters = () => {
  const [theaterMovies, setTheaterMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTheaterMovies();
  }, []);

  const loadTheaterMovies = async () => {
    try {
      const movies = await MovieService.getMovies({ availability: 'theater' });
      setTheaterMovies(movies);
    } catch (error) {
      console.error('Error loading theater movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading theater movies...</div>;
  }

  return (
    <div className="container" style={containerStyle}>
      <div style={headerStyle}>
        <div style={headerContentStyle}>
          <MapPin size={48} color="#e50914" />
          <div>
            <h1 style={titleStyle}>In Theaters</h1>
            <p style={subtitleStyle}>
              Now playing in cinemas • {theaterMovies.length} titles available
            </p>
          </div>
        </div>
      </div>

      <div style={featuresStyle}>
        <div style={featureStyle}>
          <h3>🎭 Cinema Experience</h3>
          <p>Enjoy movies on the big screen</p>
        </div>
        <div style={featureStyle}>
          <h3>🎫 Easy Booking</h3>
          <p>Reserve seats at nearby theaters</p>
        </div>
        <div style={featureStyle}>
          <h3>🍿 Premium Format</h3>
          <p>IMAX, Dolby Atmos, and more</p>
        </div>
      </div>

      {theaterMovies.length > 0 ? (
        <div className="grid grid-4" style={gridStyle}>
          {theaterMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div style={noMoviesStyle}>
          <p>No movies currently playing in theaters.</p>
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

export default Theaters;