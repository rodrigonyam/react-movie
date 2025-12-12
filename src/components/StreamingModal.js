import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Settings } from 'lucide-react';

const StreamingModal = ({ movie, onClose }) => {
  const { user } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(50);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(movie.duration * 60); // Convert minutes to seconds
  const [quality, setQuality] = useState('HD');
  const [showControls, setShowControls] = useState(true);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = (e) => {
    const newTime = (e.target.value / 100) * duration;
    setCurrentTime(newTime);
  };

  const progressPercentage = (currentTime / duration) * 100;

  return (
    <div className="modal" style={modalStyle}>
      <div style={playerContainerStyle}>
        {/* Video Player Area */}
        <div 
          style={videoPlayerStyle}
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        >
          {/* Video Placeholder */}
          <div style={videoContentStyle}>
            <img 
              src={movie.poster} 
              alt={movie.title}
              style={posterStyle}
            />
            <div style={videoOverlayStyle}>
              <button
                onClick={handlePlayPause}
                style={playButtonStyle}
              >
                {isPlaying ? <Pause size={48} /> : <Play size={48} />}
              </button>
            </div>
          </div>

          {/* Player Controls */}
          {showControls && (
            <div style={controlsStyle}>
              <div style={progressBarContainerStyle}>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progressPercentage}
                  onChange={handleTimeUpdate}
                  style={progressBarStyle}
                />
              </div>

              <div style={controlsRowStyle}>
                <div style={leftControlsStyle}>
                  <button onClick={handlePlayPause} style={controlButtonStyle}>
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </button>

                  <button onClick={handleVolumeToggle} style={controlButtonStyle}>
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => setVolume(e.target.value)}
                    style={volumeSliderStyle}
                  />

                  <span style={timeDisplayStyle}>
                    {formatTime(Math.floor(currentTime))} / {formatTime(duration)}
                  </span>
                </div>

                <div style={rightControlsStyle}>
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                    style={qualitySelectStyle}
                  >
                    <option value="4K">4K</option>
                    <option value="HD">HD</option>
                    <option value="SD">SD</option>
                  </select>

                  <button style={controlButtonStyle}>
                    <Settings size={20} />
                  </button>

                  <button style={controlButtonStyle}>
                    <Maximize size={20} />
                  </button>

                  <button onClick={onClose} style={controlButtonStyle}>
                    <X size={20} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Movie Info Sidebar */}
        <div style={sidebarStyle}>
          <h2 style={movieTitleStyle}>{movie.title}</h2>
          <p style={movieDescStyle}>{movie.description}</p>
          
          <div style={movieMetaStyle}>
            <div style={metaItemStyle}>
              <strong>Year:</strong> {movie.year}
            </div>
            <div style={metaItemStyle}>
              <strong>Duration:</strong> {movie.duration} minutes
            </div>
            <div style={metaItemStyle}>
              <strong>Genre:</strong> {movie.genre.join(', ')}
            </div>
            <div style={metaItemStyle}>
              <strong>Rating:</strong> {movie.rating}/10
            </div>
          </div>

          <div style={streamingInfoStyle}>
            <h3>Streaming Information</h3>
            <div style={streamingDetailStyle}>
              <div>Quality: <strong>{quality}</strong></div>
              <div>Bitrate: <strong>15 Mbps</strong></div>
              <div>Audio: <strong>5.1 Surround</strong></div>
              <div>Subtitles: <strong>Available</strong></div>
            </div>
          </div>

          <button onClick={onClose} className="btn btn-secondary" style={closeBtnStyle}>
            Exit Player
          </button>
        </div>
      </div>
    </div>
  );
};

// Styles
const modalStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0, 0, 0, 0.95)',
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const playerContainerStyle = {
  width: '95vw',
  height: '90vh',
  display: 'grid',
  gridTemplateColumns: '3fr 1fr',
  background: '#000',
  borderRadius: '12px',
  overflow: 'hidden'
};

const videoPlayerStyle = {
  position: 'relative',
  background: '#000',
  display: 'flex',
  alignItems: 'center',
  justify: 'center',
  cursor: 'pointer'
};

const videoContentStyle = {
  width: '100%',
  height: '100%',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const posterStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0.3
};

const videoOverlayStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(0, 0, 0, 0.3)'
};

const playButtonStyle = {
  background: 'rgba(229, 9, 20, 0.9)',
  border: 'none',
  borderRadius: '50%',
  color: 'white',
  padding: '1.5rem',
  cursor: 'pointer',
  transition: 'transform 0.2s ease'
};

const controlsStyle = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
  padding: '2rem 1rem 1rem 1rem'
};

const progressBarContainerStyle = {
  marginBottom: '1rem'
};

const progressBarStyle = {
  width: '100%',
  height: '4px',
  background: 'rgba(255, 255, 255, 0.3)',
  outline: 'none',
  cursor: 'pointer'
};

const controlsRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const leftControlsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const rightControlsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const controlButtonStyle = {
  background: 'none',
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  padding: '0.5rem',
  borderRadius: '4px',
  transition: 'background 0.2s ease'
};

const volumeSliderStyle = {
  width: '80px',
  height: '4px'
};

const timeDisplayStyle = {
  color: 'white',
  fontSize: '0.9rem',
  minWidth: '100px'
};

const qualitySelectStyle = {
  background: 'rgba(255, 255, 255, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: 'white',
  padding: '0.5rem',
  borderRadius: '4px'
};

const sidebarStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  padding: '2rem',
  color: 'white',
  overflowY: 'auto'
};

const movieTitleStyle = {
  marginBottom: '1rem',
  color: '#e50914'
};

const movieDescStyle = {
  marginBottom: '2rem',
  lineHeight: 1.5,
  color: 'rgba(255, 255, 255, 0.8)'
};

const movieMetaStyle = {
  marginBottom: '2rem'
};

const metaItemStyle = {
  marginBottom: '0.5rem',
  color: 'rgba(255, 255, 255, 0.9)'
};

const streamingInfoStyle = {
  marginBottom: '2rem'
};

const streamingDetailStyle = {
  marginTop: '1rem',
  fontSize: '0.9rem',
  color: 'rgba(255, 255, 255, 0.7)'
};

const closeBtnStyle = {
  width: '100%'
};

export default StreamingModal;