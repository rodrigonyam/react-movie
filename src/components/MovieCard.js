import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Play, Download, MapPin } from 'lucide-react';

const MovieCard = ({ movie, showActions = true }) => {
  const getAvailabilityIcons = () => {
    const icons = [];
    if (movie.available.streaming) icons.push({ icon: Play, label: 'Streaming' });
    if (movie.available.rental) icons.push({ icon: Download, label: 'Rental' });
    if (movie.available.theater) icons.push({ icon: MapPin, label: 'Theater' });
    return icons;
  };

  return (
    <div className="card" style={cardStyle}>
      <Link to={`/movie/${movie.id}`} style={linkStyle}>
        <div style={posterContainerStyle}>
          <img
            src={movie.poster}
            alt={movie.title}
            className="movie-poster"
            style={posterStyle}
          />
          <div style={overlayStyle}>
            <Play size={32} color="white" />
          </div>
        </div>
      </Link>

      <div style={contentStyle}>
        <h3 style={titleStyle}>
          <Link to={`/movie/${movie.id}`} style={titleLinkStyle}>
            {movie.title}
          </Link>
        </h3>

        <div style={metaStyle}>
          <span style={ratingStyle}>
            <Star size={14} fill="#ffd700" color="#ffd700" />
            {movie.rating}
          </span>
          <span style={yearStyle}>{movie.year}</span>
          <span style={durationStyle}>{movie.duration}min</span>
        </div>

        <div style={genreStyle}>
          {movie.genre.slice(0, 2).map(genre => (
            <span key={genre} style={genreTagStyle}>
              {genre}
            </span>
          ))}
        </div>

        {showActions && (
          <div style={actionsStyle}>
            <div style={availabilityStyle}>
              {getAvailabilityIcons().map(({ icon: Icon, label }) => (
                <span key={label} style={availabilityIconStyle} title={label}>
                  <Icon size={16} />
                </span>
              ))}
            </div>

            {movie.available.streaming && (
              <div style={priceStyle}>
                From ${movie.streamingPrice}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Styles
const cardStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: '12px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  border: '1px solid rgba(255, 255, 255, 0.1)'
};

const linkStyle = {
  textDecoration: 'none',
  color: 'inherit'
};

const posterContainerStyle = {
  position: 'relative',
  overflow: 'hidden'
};

const posterStyle = {
  width: '100%',
  height: '300px',
  objectFit: 'cover',
  transition: 'transform 0.3s ease'
};

const overlayStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0, 0, 0, 0.6)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  opacity: 0,
  transition: 'opacity 0.3s ease'
};

const contentStyle = {
  padding: '1.5rem'
};

const titleStyle = {
  margin: '0 0 1rem 0',
  fontSize: '1.2rem',
  fontWeight: 'bold'
};

const titleLinkStyle = {
  color: 'white',
  textDecoration: 'none'
};

const metaStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  marginBottom: '1rem',
  fontSize: '0.9rem'
};

const ratingStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.3rem',
  color: '#ffd700'
};

const yearStyle = {
  color: 'rgba(255, 255, 255, 0.7)'
};

const durationStyle = {
  color: 'rgba(255, 255, 255, 0.7)'
};

const genreStyle = {
  display: 'flex',
  gap: '0.5rem',
  marginBottom: '1rem',
  flexWrap: 'wrap'
};

const genreTagStyle = {
  background: 'rgba(229, 9, 20, 0.2)',
  color: '#e50914',
  padding: '0.3rem 0.8rem',
  borderRadius: '1rem',
  fontSize: '0.8rem',
  border: '1px solid rgba(229, 9, 20, 0.3)'
};

const actionsStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const availabilityStyle = {
  display: 'flex',
  gap: '0.5rem'
};

const availabilityIconStyle = {
  color: '#4CAF50',
  display: 'flex',
  alignItems: 'center'
};

const priceStyle = {
  color: '#e50914',
  fontWeight: 'bold',
  fontSize: '0.9rem'
};

export default MovieCard;