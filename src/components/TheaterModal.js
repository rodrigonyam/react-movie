import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MovieService } from '../services/movieService';
import { X, MapPin, Clock, Users, CreditCard, Calendar } from 'lucide-react';

const TheaterModal = ({ movie, onClose }) => {
  const { user, addBooking } = useAuth();
  const [theaters, setTheaters] = useState([]);
  const [selectedTheater, setSelectedTheater] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  useEffect(() => {
    loadTheaters();
  }, []);

  const loadTheaters = async () => {
    try {
      const theaterData = await MovieService.getTheaters(movie.id);
      setTheaters(theaterData);
      if (theaterData.length > 0) {
        setSelectedTheater(theaterData[0]);
      }
    } catch (error) {
      console.error('Error loading theaters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedTheater || !selectedShowtime) {
      alert('Please select a theater and showtime');
      return;
    }

    setIsBooking(true);
    
    try {
      const booking = await MovieService.bookTicket(
        movie.id,
        selectedTheater.id,
        selectedShowtime,
        selectedSeats
      );
      
      if (booking.success) {
        setBookingDetails(booking);
        addBooking(booking);
        setBookingComplete(true);
      }
    } catch (error) {
      alert('Booking failed. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  const getTotalPrice = () => {
    return selectedShowtime ? selectedShowtime.price * selectedSeats : 0;
  };

  const getNextWeekDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        })
      });
    }
    
    return dates;
  };

  if (loading) {
    return (
      <div className="modal">
        <div className="modal-content">
          <div className="loading">Loading theaters...</div>
        </div>
      </div>
    );
  }

  if (bookingComplete && bookingDetails) {
    return (
      <div className="modal">
        <div className="modal-content" style={modalContentStyle}>
          <div className="modal-header">
            <h2>Booking Confirmed! 🎭</h2>
            <button className="close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div style={successContentStyle}>
            <div style={ticketStyle}>
              <div style={ticketHeaderStyle}>
                <h3>{movie.title}</h3>
                <p>Booking ID: {bookingDetails.bookingId}</p>
              </div>

              <div style={ticketDetailsStyle}>
                <div style={ticketRowStyle}>
                  <MapPin size={16} />
                  <span>{selectedTheater.name}</span>
                </div>
                <div style={ticketRowStyle}>
                  <Calendar size={16} />
                  <span>{new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div style={ticketRowStyle}>
                  <Clock size={16} />
                  <span>{selectedShowtime.time}</span>
                </div>
                <div style={ticketRowStyle}>
                  <Users size={16} />
                  <span>{selectedSeats} {selectedSeats === 1 ? 'Ticket' : 'Tickets'}</span>
                </div>
              </div>

              <div style={ticketPriceStyle}>
                <strong>Total: ${bookingDetails.totalPrice.toFixed(2)}</strong>
              </div>
            </div>

            <div style={instructionsStyle}>
              <h4>Important Information:</h4>
              <ul>
                <li>Please arrive 30 minutes before showtime</li>
                <li>Bring a valid ID for verification</li>
                <li>Screenshots of this confirmation are accepted</li>
                <li>Contact theater for cancellations or changes</li>
              </ul>
            </div>

            <div style={actionsStyle}>
              <button className="btn btn-primary">
                Add to Calendar
              </button>
              <button className="btn btn-secondary">
                Share Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal">
      <div className="modal-content" style={modalContentStyle}>
        <div className="modal-header">
          <h2>Book Theater Tickets</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div style={contentStyle}>
          {/* Movie Info */}
          <div style={movieSectionStyle}>
            <img src={movie.poster} alt={movie.title} style={posterStyle} />
            <div>
              <h3>{movie.title} ({movie.year})</h3>
              <p style={genreStyle}>{movie.genre.join(', ')} • {movie.duration} min</p>
            </div>
          </div>

          {/* Date Selection */}
          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Select Date</h4>
            <div style={dateGridStyle}>
              {getNextWeekDates().map(date => (
                <button
                  key={date.value}
                  onClick={() => setSelectedDate(date.value)}
                  style={{
                    ...dateButtonStyle,
                    ...(selectedDate === date.value ? selectedDateStyle : {})
                  }}
                >
                  {date.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theater Selection */}
          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Select Theater</h4>
            {theaters.map(theater => (
              <div
                key={theater.id}
                style={{
                  ...theaterCardStyle,
                  ...(selectedTheater?.id === theater.id ? selectedTheaterStyle : {})
                }}
                onClick={() => setSelectedTheater(theater)}
              >
                <div style={theaterHeaderStyle}>
                  <h5>{theater.name}</h5>
                  <span style={distanceStyle}>
                    <MapPin size={14} />
                    {theater.distance} miles
                  </span>
                </div>
                <p style={addressStyle}>{theater.address}</p>
                
                {selectedTheater?.id === theater.id && (
                  <div style={showtimesStyle}>
                    <h6 style={showtimeTitleStyle}>Available Showtimes:</h6>
                    <div style={showtimeGridStyle}>
                      {theater.showtimes.map((showtime, index) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedShowtime(showtime);
                          }}
                          style={{
                            ...showtimeButtonStyle,
                            ...(selectedShowtime === showtime ? selectedShowtimeStyle : {})
                          }}
                        >
                          <div>{showtime.time}</div>
                          <div style={showtimeInfoStyle}>
                            ${showtime.price} • {showtime.seats} seats
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Seat Selection */}
          {selectedShowtime && (
            <div style={sectionStyle}>
              <h4 style={sectionTitleStyle}>Number of Tickets</h4>
              <div style={seatSelectionStyle}>
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <button
                    key={num}
                    onClick={() => setSelectedSeats(num)}
                    style={{
                      ...seatButtonStyle,
                      ...(selectedSeats === num ? selectedSeatStyle : {})
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Booking Summary */}
          {selectedShowtime && (
            <div style={summaryStyle}>
              <h4 style={sectionTitleStyle}>Booking Summary</h4>
              <div style={summaryItemStyle}>
                <span>{movie.title}</span>
                <span></span>
              </div>
              <div style={summaryItemStyle}>
                <span>{selectedTheater.name}</span>
                <span></span>
              </div>
              <div style={summaryItemStyle}>
                <span>{new Date(selectedDate).toLocaleDateString()} at {selectedShowtime.time}</span>
                <span></span>
              </div>
              <div style={summaryItemStyle}>
                <span>{selectedSeats} × ${selectedShowtime.price}</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div style={summaryItemStyle}>
                <span>Booking Fee</span>
                <span>$2.00</span>
              </div>
              <div style={summaryTotalStyle}>
                <span><strong>Total</strong></span>
                <span><strong>${(getTotalPrice() + 2).toFixed(2)}</strong></span>
              </div>
            </div>
          )}

          {/* Book Button */}
          <button
            onClick={handleBooking}
            disabled={!selectedShowtime || isBooking}
            className="btn btn-primary"
            style={bookButtonStyle}
          >
            {isBooking ? (
              <>Processing...</>
            ) : (
              <>
                <CreditCard size={20} />
                Book Tickets - ${selectedShowtime ? (getTotalPrice() + 2).toFixed(2) : '0.00'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Styles
const modalContentStyle = {
  maxWidth: '700px',
  width: '90%',
  maxHeight: '90vh'
};

const contentStyle = {
  maxHeight: '70vh',
  overflowY: 'auto'
};

const movieSectionStyle = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '2rem',
  alignItems: 'center',
  paddingBottom: '1rem',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const posterStyle = {
  width: '60px',
  height: '90px',
  objectFit: 'cover',
  borderRadius: '6px'
};

const genreStyle = {
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '0.9rem'
};

const sectionStyle = {
  marginBottom: '2rem'
};

const sectionTitleStyle = {
  marginBottom: '1rem',
  color: 'white'
};

const dateGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
  gap: '0.5rem'
};

const dateButtonStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: 'white',
  padding: '0.75rem 0.5rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '0.9rem',
  transition: 'all 0.3s ease'
};

const selectedDateStyle = {
  background: 'rgba(229, 9, 20, 0.2)',
  borderColor: '#e50914',
  color: '#e50914'
};

const theaterCardStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '8px',
  padding: '1rem',
  marginBottom: '0.5rem',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

const selectedTheaterStyle = {
  background: 'rgba(229, 9, 20, 0.1)',
  borderColor: '#e50914'
};

const theaterHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '0.5rem'
};

const distanceStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.3rem',
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '0.9rem'
};

const addressStyle = {
  color: 'rgba(255, 255, 255, 0.6)',
  fontSize: '0.9rem',
  marginBottom: '1rem'
};

const showtimesStyle = {
  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  paddingTop: '1rem'
};

const showtimeTitleStyle = {
  marginBottom: '0.5rem',
  color: 'white',
  fontSize: '1rem'
};

const showtimeGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
  gap: '0.5rem'
};

const showtimeButtonStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: 'white',
  padding: '0.75rem 0.5rem',
  borderRadius: '6px',
  cursor: 'pointer',
  textAlign: 'center',
  transition: 'all 0.3s ease'
};

const selectedShowtimeStyle = {
  background: 'rgba(76, 175, 80, 0.2)',
  borderColor: '#4CAF50'
};

const showtimeInfoStyle = {
  fontSize: '0.8rem',
  color: 'rgba(255, 255, 255, 0.7)',
  marginTop: '0.3rem'
};

const seatSelectionStyle = {
  display: 'flex',
  gap: '0.5rem',
  flexWrap: 'wrap'
};

const seatButtonStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: 'white',
  width: '50px',
  height: '50px',
  borderRadius: '6px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.1rem',
  fontWeight: 'bold',
  transition: 'all 0.3s ease'
};

const selectedSeatStyle = {
  background: 'rgba(76, 175, 80, 0.2)',
  borderColor: '#4CAF50'
};

const summaryStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  padding: '1rem',
  borderRadius: '8px',
  marginBottom: '1rem'
};

const summaryItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '0.5rem',
  color: 'rgba(255, 255, 255, 0.8)',
  fontSize: '0.9rem'
};

const summaryTotalStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  paddingTop: '0.5rem',
  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  color: 'white',
  fontSize: '1.1rem'
};

const bookButtonStyle = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem'
};

// Success styles
const successContentStyle = {
  textAlign: 'center'
};

const ticketStyle = {
  background: 'linear-gradient(135deg, rgba(229, 9, 20, 0.1) 0%, rgba(229, 9, 20, 0.05) 100%)',
  border: '2px dashed #e50914',
  borderRadius: '12px',
  padding: '2rem',
  marginBottom: '2rem'
};

const ticketHeaderStyle = {
  marginBottom: '1.5rem',
  paddingBottom: '1rem',
  borderBottom: '1px dashed rgba(229, 9, 20, 0.3)'
};

const ticketDetailsStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  marginBottom: '1.5rem'
};

const ticketRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  justifyContent: 'center',
  color: 'white'
};

const ticketPriceStyle = {
  fontSize: '1.3rem',
  color: '#e50914'
};

const instructionsStyle = {
  background: 'rgba(255, 193, 7, 0.1)',
  border: '1px solid rgba(255, 193, 7, 0.3)',
  borderRadius: '8px',
  padding: '1rem',
  marginBottom: '2rem',
  textAlign: 'left',
  color: 'rgba(255, 255, 255, 0.9)'
};

const actionsStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center'
};

export default TheaterModal;