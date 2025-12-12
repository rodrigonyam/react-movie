import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Play, Download, MapPin, Calendar, Clock } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="container" style={containerStyle}>
        <div style={notLoggedInStyle}>
          <User size={64} color="rgba(255, 255, 255, 0.3)" />
          <h2>Please log in to view your profile</h2>
          <p>Sign in to access your rentals, bookings, and preferences</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={containerStyle}>
      <div style={headerStyle}>
        <div style={userInfoStyle}>
          <div style={avatarStyle}>
            <User size={48} />
          </div>
          <div>
            <h1 style={nameStyle}>{user.name}</h1>
            <p style={emailStyle}>{user.email}</p>
          </div>
        </div>
        <button onClick={logout} className="btn btn-secondary">
          Logout
        </button>
      </div>

      <div style={statsStyle}>
        <div className="card" style={statCardStyle}>
          <Play size={32} color="#4CAF50" />
          <h3>{user.subscriptions?.length || 0}</h3>
          <p>Active Subscriptions</p>
        </div>
        <div className="card" style={statCardStyle}>
          <Download size={32} color="#2196F3" />
          <h3>{user.rentals?.length || 0}</h3>
          <p>Movie Rentals</p>
        </div>
        <div className="card" style={statCardStyle}>
          <MapPin size={32} color="#FF9800" />
          <h3>{user.bookings?.length || 0}</h3>
          <p>Theater Bookings</p>
        </div>
      </div>

      {/* Recent Rentals */}
      {user.rentals && user.rentals.length > 0 && (
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Recent Rentals</h2>
          <div style={listStyle}>
            {user.rentals.slice(0, 3).map((rental, index) => (
              <div key={index} className="card" style={itemCardStyle}>
                <div style={itemInfoStyle}>
                  <Download size={20} color="#2196F3" />
                  <div>
                    <h4>{rental.movie.title}</h4>
                    <p style={itemMetaStyle}>
                      Rented for {rental.duration} • 
                      Expires: {new Date(rental.expiresAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div style={itemActionsStyle}>
                  <button className="btn btn-primary">Watch</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Bookings */}
      {user.bookings && user.bookings.length > 0 && (
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Theater Bookings</h2>
          <div style={listStyle}>
            {user.bookings.slice(0, 3).map((booking, index) => (
              <div key={index} className="card" style={itemCardStyle}>
                <div style={itemInfoStyle}>
                  <MapPin size={20} color="#FF9800" />
                  <div>
                    <h4>Movie Booking #{booking.bookingId.split('_')[1]}</h4>
                    <p style={itemMetaStyle}>
                      {booking.showtime.time} • {booking.seats} tickets • 
                      ${booking.totalPrice}
                    </p>
                  </div>
                </div>
                <div style={itemActionsStyle}>
                  <button className="btn btn-secondary">View Ticket</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Account Settings */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Account Settings</h2>
        <div style={settingsStyle}>
          <div className="card" style={settingCardStyle}>
            <h4>Personal Information</h4>
            <p>Update your name, email, and password</p>
            <button className="btn btn-secondary">Edit Profile</button>
          </div>
          <div className="card" style={settingCardStyle}>
            <h4>Payment Methods</h4>
            <p>Manage your saved payment options</p>
            <button className="btn btn-secondary">Manage Payments</button>
          </div>
          <div className="card" style={settingCardStyle}>
            <h4>Preferences</h4>
            <p>Set your viewing preferences and notifications</p>
            <button className="btn btn-secondary">Update Preferences</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const containerStyle = {
  padding: '2rem',
  minHeight: '100vh'
};

const notLoggedInStyle = {
  textAlign: 'center',
  padding: '4rem 2rem',
  color: 'rgba(255, 255, 255, 0.8)'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '3rem',
  paddingBottom: '2rem',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const userInfoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem'
};

const avatarStyle = {
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #e50914 0%, #b20610 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white'
};

const nameStyle = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  marginBottom: '0.5rem',
  color: 'white'
};

const emailStyle = {
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '1.1rem'
};

const statsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '2rem',
  marginBottom: '3rem'
};

const statCardStyle = {
  textAlign: 'center',
  padding: '2rem'
};

const sectionStyle = {
  marginBottom: '3rem'
};

const sectionTitleStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  marginBottom: '1.5rem',
  color: 'white'
};

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

const itemCardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem'
};

const itemInfoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const itemMetaStyle = {
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '0.9rem',
  marginTop: '0.3rem'
};

const itemActionsStyle = {
  display: 'flex',
  gap: '0.5rem'
};

const settingsStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '2rem'
};

const settingCardStyle = {
  padding: '2rem',
  textAlign: 'center'
};

export default Profile;