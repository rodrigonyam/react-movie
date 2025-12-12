import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Play, Search, User, Menu, X } from 'lucide-react';
import AuthModal from './AuthModal';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/movies', label: 'Movies' },
    { path: '/streaming', label: 'Streaming' },
    { path: '/rentals', label: 'Rentals' },
    { path: '/theaters', label: 'Theaters' }
  ];

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav style={navStyle}>
        <div className="container" style={containerStyle}>
          <Link to="/" style={logoStyle}>
            <Play size={32} />
            <span>MovieHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div style={desktopNavStyle}>
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  ...navLinkStyle,
                  ...(location.pathname === item.path ? activeNavLinkStyle : {})
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* User Section */}
          <div style={userSectionStyle}>
            {user ? (
              <div style={userMenuStyle}>
                <Link to="/profile" style={userLinkStyle}>
                  <User size={20} />
                  <span>{user.name}</span>
                </Link>
                <button onClick={handleLogout} style={logoutBtnStyle}>
                  Logout
                </button>
              </div>
            ) : (
              <div style={authButtonsStyle}>
                <button
                  onClick={() => handleAuthClick('login')}
                  style={loginBtnStyle}
                >
                  Login
                </button>
                <button
                  onClick={() => handleAuthClick('register')}
                  style={registerBtnStyle}
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={mobileMenuBtnStyle}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={mobileMenuStyle}>
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                style={mobileNavLinkStyle}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {!user && (
              <div style={mobileAuthStyle}>
                <button
                  onClick={() => handleAuthClick('login')}
                  style={mobileAuthBtnStyle}
                >
                  Login
                </button>
                <button
                  onClick={() => handleAuthClick('register')}
                  style={mobileAuthBtnStyle}
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitchMode={setAuthMode}
        />
      )}
    </>
  );
};

// Styles
const navStyle = {
  background: 'rgba(0, 0, 0, 0.9)',
  backdropFilter: 'blur(10px)',
  position: 'sticky',
  top: 0,
  zIndex: 100,
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const containerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  maxWidth: '1200px',
  margin: '0 auto'
};

const logoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: '#e50914',
  textDecoration: 'none',
  fontSize: '1.5rem',
  fontWeight: 'bold'
};

const desktopNavStyle = {
  display: 'flex',
  gap: '2rem',
  alignItems: 'center'
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '0.5rem',
  transition: 'all 0.3s ease'
};

const activeNavLinkStyle = {
  background: 'rgba(229, 9, 20, 0.2)',
  color: '#e50914'
};

const userSectionStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const userMenuStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const userLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '0.5rem',
  background: 'rgba(255, 255, 255, 0.1)'
};

const logoutBtnStyle = {
  background: 'none',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: 'white',
  padding: '0.5rem 1rem',
  borderRadius: '0.5rem',
  cursor: 'pointer'
};

const authButtonsStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'center'
};

const loginBtnStyle = {
  background: 'none',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  color: 'white',
  padding: '0.5rem 1rem',
  borderRadius: '0.5rem',
  cursor: 'pointer'
};

const registerBtnStyle = {
  background: '#e50914',
  border: 'none',
  color: 'white',
  padding: '0.5rem 1rem',
  borderRadius: '0.5rem',
  cursor: 'pointer'
};

const mobileMenuBtnStyle = {
  display: 'none',
  background: 'none',
  border: 'none',
  color: 'white',
  cursor: 'pointer'
};

const mobileMenuStyle = {
  display: 'none',
  flexDirection: 'column',
  background: 'rgba(0, 0, 0, 0.95)',
  padding: '1rem',
  borderTop: '1px solid rgba(255, 255, 255, 0.1)'
};

const mobileNavLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '1rem',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const mobileAuthStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  padding: '1rem'
};

const mobileAuthBtnStyle = {
  background: '#e50914',
  border: 'none',
  color: 'white',
  padding: '0.75rem',
  borderRadius: '0.5rem',
  cursor: 'pointer'
};

export default Navbar;