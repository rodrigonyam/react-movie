import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MovieService } from '../services/movieService';
import { X, Download, Clock, Calendar, CreditCard } from 'lucide-react';

const RentalModal = ({ movie, onClose }) => {
  const { user, addRental } = useAuth();
  const [selectedDuration, setSelectedDuration] = useState('48h');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [rentalComplete, setRentalComplete] = useState(false);
  const [rentalDetails, setRentalDetails] = useState(null);

  const rentalOptions = [
    { value: '24h', label: '24 Hours', price: movie.rentalPrice },
    { value: '48h', label: '48 Hours', price: movie.rentalPrice + 1 },
    { value: '7d', label: '7 Days', price: movie.rentalPrice + 3 }
  ];

  const paymentMethods = [
    { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
    { value: 'paypal', label: 'PayPal', icon: '🅿️' },
    { value: 'apple', label: 'Apple Pay', icon: '🍎' },
    { value: 'google', label: 'Google Pay', icon: '🔍' }
  ];

  const getSelectedPrice = () => {
    const option = rentalOptions.find(opt => opt.value === selectedDuration);
    return option ? option.price : movie.rentalPrice;
  };

  const getExpiryDate = () => {
    const now = new Date();
    let hours = 48;
    
    switch (selectedDuration) {
      case '24h':
        hours = 24;
        break;
      case '48h':
        hours = 48;
        break;
      case '7d':
        hours = 168;
        break;
      default:
        hours = 48;
    }
    
    return new Date(now.getTime() + hours * 60 * 60 * 1000);
  };

  const handleRental = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const rental = await MovieService.rentMovie(movie.id, selectedDuration);
      
      if (rental.success) {
        setRentalDetails(rental);
        addRental(rental);
        setRentalComplete(true);
      }
    } catch (error) {
      alert('Rental failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (rentalComplete && rentalDetails) {
    return (
      <div className="modal">
        <div className="modal-content" style={modalContentStyle}>
          <div className="modal-header">
            <h2>Rental Successful! 🎉</h2>
            <button className="close-btn" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div style={successContentStyle}>
            <div style={movieInfoStyle}>
              <img src={movie.poster} alt={movie.title} style={thumbnailStyle} />
              <div>
                <h3>{movie.title}</h3>
                <p>Rental ID: {rentalDetails.rentalId}</p>
              </div>
            </div>

            <div style={rentalInfoStyle}>
              <div style={infoItemStyle}>
                <Clock size={16} />
                <span>Duration: {rentalOptions.find(opt => opt.value === selectedDuration)?.label}</span>
              </div>
              <div style={infoItemStyle}>
                <Calendar size={16} />
                <span>Expires: {new Date(rentalDetails.expiresAt).toLocaleString()}</span>
              </div>
              <div style={infoItemStyle}>
                <Download size={16} />
                <span>Available for download and streaming</span>
              </div>
            </div>

            <div style={actionsStyle}>
              <button className="btn btn-primary" style={actionBtnStyle}>
                <Download size={16} />
                Download Now
              </button>
              <button className="btn btn-secondary" style={actionBtnStyle}>
                Stream Online
              </button>
            </div>

            <div style={noticeStyle}>
              <p><strong>Important:</strong></p>
              <ul>
                <li>You can watch this movie unlimited times during the rental period</li>
                <li>Downloaded content will be available offline</li>
                <li>Rental expires automatically after the selected duration</li>
              </ul>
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
          <h2>Rent Movie</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div style={contentStyle}>
          {/* Movie Info */}
          <div style={movieSectionStyle}>
            <img src={movie.poster} alt={movie.title} style={posterStyle} />
            <div style={movieDetailsStyle}>
              <h3>{movie.title} ({movie.year})</h3>
              <p style={genreStyle}>{movie.genre.join(', ')}</p>
              <p style={descriptionStyle}>{movie.description}</p>
            </div>
          </div>

          {/* Rental Options */}
          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Rental Duration</h4>
            <div style={optionsGridStyle}>
              {rentalOptions.map(option => (
                <label
                  key={option.value}
                  style={{
                    ...optionCardStyle,
                    ...(selectedDuration === option.value ? selectedOptionStyle : {})
                  }}
                >
                  <input
                    type="radio"
                    name="duration"
                    value={option.value}
                    checked={selectedDuration === option.value}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    style={{ display: 'none' }}
                  />
                  <div style={optionHeaderStyle}>
                    <span style={optionLabelStyle}>{option.label}</span>
                    <span style={optionPriceStyle}>${option.price}</span>
                  </div>
                  <div style={optionDetailsStyle}>
                    <small>Expires: {getExpiryDate().toLocaleDateString()}</small>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div style={sectionStyle}>
            <h4 style={sectionTitleStyle}>Payment Method</h4>
            <div style={paymentGridStyle}>
              {paymentMethods.map(method => (
                <label
                  key={method.value}
                  style={{
                    ...paymentOptionStyle,
                    ...(paymentMethod === method.value ? selectedPaymentStyle : {})
                  }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ display: 'none' }}
                  />
                  <span style={paymentIconStyle}>{method.icon}</span>
                  <span>{method.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div style={summaryStyle}>
            <h4 style={sectionTitleStyle}>Order Summary</h4>
            <div style={summaryItemStyle}>
              <span>Movie Rental ({rentalOptions.find(opt => opt.value === selectedDuration)?.label})</span>
              <span>${getSelectedPrice()}</span>
            </div>
            <div style={summaryItemStyle}>
              <span>Tax</span>
              <span>$0.50</span>
            </div>
            <div style={summaryTotalStyle}>
              <span><strong>Total</strong></span>
              <span><strong>${(getSelectedPrice() + 0.50).toFixed(2)}</strong></span>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleRental}
            disabled={isProcessing}
            className="btn btn-primary"
            style={rentButtonStyle}
          >
            {isProcessing ? (
              <>
                <div style={spinnerStyle}></div>
                Processing...
              </>
            ) : (
              <>
                <CreditCard size={20} />
                Rent for ${(getSelectedPrice() + 0.50).toFixed(2)}
              </>
            )}
          </button>

          <p style={disclaimerStyle}>
            By proceeding, you agree to our rental terms. Rental period starts immediately upon purchase.
          </p>
        </div>
      </div>
    </div>
  );
};

// Styles
const modalContentStyle = {
  maxWidth: '600px',
  width: '90%'
};

const contentStyle = {
  maxHeight: '70vh',
  overflowY: 'auto'
};

const movieSectionStyle = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '2rem',
  paddingBottom: '1rem',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
};

const posterStyle = {
  width: '80px',
  height: '120px',
  objectFit: 'cover',
  borderRadius: '8px'
};

const movieDetailsStyle = {
  flex: 1
};

const genreStyle = {
  color: 'rgba(255, 255, 255, 0.7)',
  fontSize: '0.9rem',
  marginBottom: '0.5rem'
};

const descriptionStyle = {
  color: 'rgba(255, 255, 255, 0.6)',
  fontSize: '0.85rem',
  lineHeight: 1.4
};

const sectionStyle = {
  marginBottom: '2rem'
};

const sectionTitleStyle = {
  marginBottom: '1rem',
  color: 'white'
};

const optionsGridStyle = {
  display: 'grid',
  gap: '0.5rem'
};

const optionCardStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '8px',
  padding: '1rem',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

const selectedOptionStyle = {
  background: 'rgba(229, 9, 20, 0.1)',
  borderColor: '#e50914'
};

const optionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '0.5rem'
};

const optionLabelStyle = {
  fontWeight: '600',
  color: 'white'
};

const optionPriceStyle = {
  color: '#e50914',
  fontWeight: 'bold'
};

const optionDetailsStyle = {
  color: 'rgba(255, 255, 255, 0.6)'
};

const paymentGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '0.5rem'
};

const paymentOptionStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '8px',
  padding: '1rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  transition: 'all 0.3s ease'
};

const selectedPaymentStyle = {
  background: 'rgba(229, 9, 20, 0.1)',
  borderColor: '#e50914'
};

const paymentIconStyle = {
  fontSize: '1.2rem'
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
  color: 'rgba(255, 255, 255, 0.8)'
};

const summaryTotalStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  paddingTop: '0.5rem',
  borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  color: 'white'
};

const rentButtonStyle = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  marginBottom: '1rem'
};

const spinnerStyle = {
  width: '16px',
  height: '16px',
  border: '2px solid rgba(255, 255, 255, 0.3)',
  borderTop: '2px solid white',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite'
};

const disclaimerStyle = {
  fontSize: '0.8rem',
  color: 'rgba(255, 255, 255, 0.6)',
  textAlign: 'center',
  lineHeight: 1.4
};

// Success styles
const successContentStyle = {
  textAlign: 'center'
};

const movieInfoStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  marginBottom: '2rem',
  padding: '1rem',
  background: 'rgba(76, 175, 80, 0.1)',
  borderRadius: '8px'
};

const thumbnailStyle = {
  width: '60px',
  height: '90px',
  objectFit: 'cover',
  borderRadius: '6px'
};

const rentalInfoStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  marginBottom: '2rem'
};

const infoItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  justifyContent: 'center',
  color: 'rgba(255, 255, 255, 0.8)'
};

const actionsStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center',
  marginBottom: '2rem'
};

const actionBtnStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
};

const noticeStyle = {
  background: 'rgba(255, 193, 7, 0.1)',
  border: '1px solid rgba(255, 193, 7, 0.3)',
  borderRadius: '8px',
  padding: '1rem',
  textAlign: 'left',
  color: 'rgba(255, 255, 255, 0.9)'
};

export default RentalModal;