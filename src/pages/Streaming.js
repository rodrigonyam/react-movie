import React, { useState, useEffect } from 'react';
import { MovieService } from '../services/movieService';
import { Play, Search, Filter } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const Streaming = () => {
  const [streamingMovies, setStreamingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStreamingMovies();
  }, []);

  const loadStreamingMovies = async () => {
    try {
      const movies = await MovieService.getMovies({ availability: 'streaming' });
      setStreamingMovies(movies);
    } catch (error) {
      console.error('Error loading streaming movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading streaming movies...</div>;
  }

  return (
    <div className="container" style={containerStyle}>
      <div style={headerStyle}>
        <div style={headerContentStyle}>
          <Play size={48} color="#e50914" />
          <div>
            <h1 style={titleStyle}>Streaming Library</h1>
            <p style={subtitleStyle}>
              Watch unlimited movies instantly • {streamingMovies.length} titles available
            </p>
          </div>
        </div>
      </div>

      <div style={featuresStyle}>
        <div style={featureStyle}>
          <h3>🎬 Unlimited Streaming</h3>
          <p>Watch as many movies as you want, anytime</p>
        </div>
        <div style={featureStyle}>
          <h3>📱 Multi-Device</h3>
          <p>Stream on any device, anywhere</p>
        </div>
        <div style={featureStyle}>
          <h3>🔥 New Releases</h3>
          <p>Latest movies added regularly</p>
        </div>
      </div>

      {streamingMovies.length > 0 ? (
        <div className="grid grid-4" style={gridStyle}>
          {streamingMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div style={noMoviesStyle}>
          <p>No streaming movies available at the moment.</p>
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

export default Streaming;