import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MovieService } from '../services/movieService';
import { useAuth } from '../contexts/AuthContext';
import { Star, Clock, Calendar, Play, Download, MapPin, ArrowLeft } from 'lucide-react';
import StreamingModal from '../components/StreamingModal';
import RentalModal from '../components/RentalModal';
import TheaterModal from '../components/TheaterModal';

const MovieDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    try {
      setLoading(true);
      const movieData = await MovieService.getMovieById(id);
      if (movieData) {
        setMovie(movieData);
      } else {
        setError('Movie not found');
      }
    } catch (err) {
      setError('Failed to load movie details');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action) => {
    if (!user) {
      alert('Please login to continue');
      return;
    }
    setActiveModal(action);
  };

  if (loading) {
    return <div className="loading">Loading movie details...</div>;
  }

  if (error || !movie) {
    return (
      <div className="error">
        <p>{error || 'Movie not found'}</p>
        <Link to="/movies" className="btn btn-primary">
          Back to Movies
        </Link>
      </div>
    );
  }

  return (
    <div style={detailStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <Link to="/movies" style={backLinkStyle}>
          <ArrowLeft size={20} />
          Back to Movies
        </Link>
      </div>

      {/* Movie Details */}
      <div className="container" style={containerStyle}>
        <div style={movieContainerStyle}>
          <div style={posterSectionStyle}>
            <img
              src={movie.poster}
              alt={movie.title}
              style={posterImageStyle}
            />
          </div>

          <div style={detailsSectionStyle}>
            <h1 style={titleStyle}>{movie.title}</h1>
            
            <div style={metaInfoStyle}>
              <span style={ratingStyle}>
                <Star size={20} fill="#ffd700" color="#ffd700" />
                {movie.rating}/10
              </span>
              <span style={durationStyle}>
                <Clock size={18} />
                {movie.duration} minutes
              </span>
              <span style={yearStyle}>
                <Calendar size={18} />
                {movie.year}
              </span>
            </div>

            <div style={genresStyle}>
              {movie.genre.map(genre => (
                <span key={genre} style={genreTagStyle}>
                  {genre}
                </span>
              ))}
            </div>

            <p style={descriptionStyle}>{movie.description}</p>

            {/* Action Buttons */}
            <div style={actionsStyle}>
              {movie.available.streaming && (
                <button
                  onClick={() => handleAction('streaming')}
                  className="btn btn-primary"
                  style={actionBtnStyle}
                >
                  <Play size={20} />
                  Stream Now - ${movie.streamingPrice}
                </button>
              )}

              {movie.available.rental && (
                <button
                  onClick={() => handleAction('rental')}
                  className="btn btn-secondary"
                  style={actionBtnStyle}
                >
                  <Download size={20} />
                  Rent - ${movie.rentalPrice}
                </button>
              )}

              {movie.available.theater && (
                <button
                  onClick={() => handleAction('theater')}
                  className="btn btn-secondary"
                  style={actionBtnStyle}
                >
                  <MapPin size={20} />
                  Book Theater Tickets
                </button>
              )}
            </div>

            {/* Availability Info */}
            <div style={availabilityStyle}>
              <h3 style={availabilityTitleStyle}>Available on:</h3>
              <div style={availabilityListStyle}>
                {movie.available.streaming && (
                  <div style={availabilityItemStyle}>
                    <Play size={16} color="#4CAF50" />
                    <span>Streaming Platform</span>
                  </div>
                )}
                {movie.available.rental && (
                  <div style={availabilityItemStyle}>
                    <Download size={16} color="#4CAF50" />
                    <span>Digital Rental</span>
                  </div>
                )}
                {movie.available.theater && (
                  <div style={availabilityItemStyle}>
                    <MapPin size={16} color="#4CAF50" />
                    <span>In Theaters</span>
                  </div>
                )}
              </div>
            </div>

            {/* Trailer Section */}
            <div style={trailerSectionStyle}>
              <h3>Watch Trailer</h3>
              <div style={trailerPlaceholderStyle}>
                <Play size={48} />
                <p>Trailer Preview</p>
                <small>Click to watch on external platform</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'streaming' && (
        <StreamingModal
          movie={movie}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'rental' && (
        <RentalModal
          movie={movie}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'theater' && (
        <TheaterModal
          movie={movie}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};

// Styles
const detailStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)'
};

const headerStyle = {
  padding: '2rem',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const backLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '6px',
  background: 'rgba(255, 255, 255, 0.1)',
  transition: 'background 0.3s ease'
};

const containerStyle = {
  padding: '2rem'
};

const movieContainerStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 2fr',
  gap: '3rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

const posterSectionStyle = {
  textAlign: 'center'
};

const posterImageStyle = {
  width: '100%',
  maxWidth: '400px',
  height: 'auto',
  borderRadius: '12px',
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
};

const detailsSectionStyle = {
  color: 'white'
};

const titleStyle = {
  fontSize: '3rem',
  fontWeight: 'bold',
  marginBottom: '1.5rem',
  background: 'linear-gradient(135deg, #ffffff 0%, #e50914 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
};

const metaInfoStyle = {
  display: 'flex',
  gap: '2rem',
  marginBottom: '2rem',
  alignItems: 'center'
};

const ratingStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '1.2rem',
  color: '#ffd700'
};

const durationStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

const yearStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

const genresStyle = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '2rem',
  flexWrap: 'wrap'
};

const genreTagStyle = {
  background: 'rgba(229, 9, 20, 0.2)',
  color: '#e50914',
  padding: '0.5rem 1rem',
  borderRadius: '2rem',
  fontSize: '1rem',
  border: '1px solid rgba(229, 9, 20, 0.3)'
};

const descriptionStyle = {
  fontSize: '1.2rem',
  lineHeight: 1.6,
  marginBottom: '3rem',
  color: 'rgba(255, 255, 255, 0.9)'
};

const actionsStyle = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '3rem',
  flexWrap: 'wrap'
};

const actionBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  padding: '1rem 2rem',
  fontSize: '1.1rem'
};

const availabilityStyle = {
  marginBottom: '3rem'
};

const availabilityTitleStyle = {
  marginBottom: '1rem',
  color: 'white'
};

const availabilityListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem'
};

const availabilityItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

const trailerSectionStyle = {
  marginTop: '3rem'
};

const trailerPlaceholderStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '2px dashed rgba(255, 255, 255, 0.2)',
  borderRadius: '12px',
  padding: '3rem',
  textAlign: 'center',
  color: 'rgba(255, 255, 255, 0.6)',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

export default MovieDetail;