import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MovieService } from '../services/movieService';
import { Play, Star, Clock, Calendar } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const movies = await MovieService.getMovies();
        
        // Featured movies (highest rated)
        setFeaturedMovies(movies.slice(0, 3));
        
        // New releases (recent movies)
        setNewReleases(movies.filter(movie => movie.year >= 2023));
        
        // Trending (random selection for demo)
        setTrending(movies.slice(2, 6));
      } catch (error) {
        console.error('Error loading home data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div style={homeStyle}>
      {/* Hero Section */}
      {featuredMovies.length > 0 && (
        <section style={heroStyle}>
          <div style={heroContentStyle}>
            <h1 style={heroTitleStyle}>{featuredMovies[0].title}</h1>
            <div style={heroMetaStyle}>
              <span style={ratingStyle}>
                <Star size={16} fill="#ffd700" color="#ffd700" />
                {featuredMovies[0].rating}
              </span>
              <span style={durationStyle}>
                <Clock size={16} />
                {featuredMovies[0].duration} min
              </span>
              <span style={yearStyle}>
                <Calendar size={16} />
                {featuredMovies[0].year}
              </span>
            </div>
            <p style={heroDescStyle}>{featuredMovies[0].description}</p>
            <div style={heroActionsStyle}>
              <Link
                to={`/movie/${featuredMovies[0].id}`}
                className="btn btn-primary"
                style={playBtnStyle}
              >
                <Play size={20} />
                Watch Now
              </Link>
              <Link
                to={`/movie/${featuredMovies[0].id}`}
                className="btn btn-secondary"
              >
                More Info
              </Link>
            </div>
          </div>
          <div style={heroImageStyle}>
            <img
              src={featuredMovies[0].poster}
              alt={featuredMovies[0].title}
              style={heroImgStyle}
            />
          </div>
        </section>
      )}

      <div className="container" style={containerStyle}>
        {/* Featured Movies */}
        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Featured Movies</h2>
          <div className="grid grid-3" style={gridStyle}>
            {featuredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        {/* New Releases */}
        {newReleases.length > 0 && (
          <section style={sectionStyle}>
            <h2 style={sectionTitleStyle}>New Releases</h2>
            <div className="grid grid-4" style={gridStyle}>
              {newReleases.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}

        {/* Trending */}
        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Trending Now</h2>
          <div className="grid grid-4" style={gridStyle}>
            {trending.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>

        {/* Categories */}
        <section style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Browse by Category</h2>
          <div style={categoriesStyle}>
            <Link to="/streaming" className="card" style={categoryCardStyle}>
              <h3>🎬 Streaming</h3>
              <p>Watch unlimited movies instantly</p>
            </Link>
            <Link to="/rentals" className="card" style={categoryCardStyle}>
              <h3>📱 Rentals</h3>
              <p>Rent the latest releases</p>
            </Link>
            <Link to="/theaters" className="card" style={categoryCardStyle}>
              <h3>🎭 Theaters</h3>
              <p>Book tickets for cinema experience</p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

// Styles
const homeStyle = {
  minHeight: '100vh'
};

const heroStyle = {
  display: 'flex',
  alignItems: 'center',
  minHeight: '70vh',
  padding: '2rem',
  background: 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%)',
  marginBottom: '3rem'
};

const heroContentStyle = {
  flex: 1,
  maxWidth: '600px',
  paddingRight: '2rem'
};

const heroTitleStyle = {
  fontSize: '3.5rem',
  fontWeight: 'bold',
  marginBottom: '1rem',
  background: 'linear-gradient(135deg, #ffffff 0%, #e50914 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
};

const heroMetaStyle = {
  display: 'flex',
  gap: '1.5rem',
  marginBottom: '1.5rem',
  alignItems: 'center'
};

const ratingStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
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

const heroDescStyle = {
  fontSize: '1.2rem',
  lineHeight: 1.6,
  marginBottom: '2rem',
  color: 'rgba(255, 255, 255, 0.9)'
};

const heroActionsStyle = {
  display: 'flex',
  gap: '1rem'
};

const playBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
};

const heroImageStyle = {
  flex: 1,
  textAlign: 'center'
};

const heroImgStyle = {
  maxWidth: '100%',
  height: 'auto',
  borderRadius: '12px',
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
};

const containerStyle = {
  padding: '0 2rem'
};

const sectionStyle = {
  marginBottom: '4rem'
};

const sectionTitleStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  marginBottom: '2rem',
  color: 'white'
};

const gridStyle = {
  gap: '2rem'
};

const categoriesStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '2rem'
};

const categoryCardStyle = {
  textDecoration: 'none',
  color: 'white',
  padding: '3rem 2rem',
  textAlign: 'center',
  transition: 'all 0.3s ease'
};

export default Home;