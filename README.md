# MovieHub - React Movie Application

A comprehensive React movie application that supports streaming, rentals, and theater bookings. Built with modern React patterns and a sleek, responsive design.

## Features

### 🎬 **Multi-Platform Experience**
- **Streaming**: Unlimited movie streaming with HD quality
- **Rentals**: Rent latest releases for 24h, 48h, or 7 days
- **Theater Booking**: Book tickets at nearby theaters with seat selection

### 🔐 **User Authentication**
- Secure login and registration system
- User profiles with rental and booking history
- Persistent authentication with local storage

### 🎥 **Movie Management**
- Advanced search and filtering by genre, year, rating
- Detailed movie information with ratings, descriptions, and trailers
- High-quality movie posters and metadata

### 📱 **Responsive Design**
- Mobile-first responsive layout
- Modern glassmorphism design elements
- Smooth animations and transitions
- Dark theme optimized for movie viewing

### 🎮 **Interactive Features**
- Full-featured video player with controls
- Theater seat selection and showtime booking
- Rental duration options with payment simulation
- Real-time availability status

## Technology Stack

- **Frontend**: React 18, React Router DOM
- **Icons**: Lucide React
- **Styling**: CSS-in-JS with modern design patterns
- **State Management**: React Context API
- **Date Handling**: date-fns
- **Testing**: Jest, React Testing Library

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/react-movie-app.git
   cd react-movie-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up OMDb API key**
   Create a `.env` file in the project root and add:
   ```bash
   REACT_APP_OMDB_API_KEY=your_omdb_api_key
   ```
   You can copy from `.env.example` and replace the value.

4. **Set up the backend (optional, recommended)**
   ```bash
   cd backend
   npm install
   ```
   Create `backend/.env` from `backend/.env.example` and set `OMDB_API_KEY`.
   Start the backend:
   ```bash
   npm run dev
   ```
   Then, in the frontend `.env`, add:
   ```bash
   REACT_APP_API_BASE_URL=http://localhost:4000
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── AuthModal.js     # Login/Register modal
│   ├── MovieCard.js     # Movie display card
│   ├── Navbar.js        # Navigation component
│   ├── StreamingModal.js # Video player modal
│   ├── RentalModal.js   # Movie rental interface
│   └── TheaterModal.js  # Theater booking interface
├── contexts/            # React Context providers
│   └── AuthContext.js   # Authentication state management
├── pages/              # Main application pages
│   ├── Home.js         # Landing page
│   ├── Movies.js       # Movie catalog with search
│   ├── MovieDetail.js  # Individual movie details
│   ├── Streaming.js    # Streaming library
│   ├── Rentals.js      # Rental catalog
│   ├── Theaters.js     # Theater listings
│   └── Profile.js      # User profile and history
├── services/           # API and data services
│   └── movieService.js # Movie data management
├── App.js             # Main application component
├── index.js           # Application entry point
└── index.css          # Global styles
```

## Key Features Detail

### 🎬 **Streaming Experience**
- **Video Player**: Custom-built player with play/pause, volume control, seek bar
- **Quality Selection**: 4K, HD, SD quality options
- **Full Screen**: Immersive viewing experience
- **Progress Tracking**: Resume watching from where you left off

### 💳 **Rental System**
- **Flexible Duration**: 24 hours, 48 hours, or 7 days
- **Multiple Payment Methods**: Credit card, PayPal, Apple Pay, Google Pay
- **Download Option**: Offline viewing capability
- **Automatic Expiration**: Rentals expire automatically

### 🎭 **Theater Booking**
- **Date Selection**: Book tickets up to a week in advance
- **Theater Locations**: Multiple theaters with distance information
- **Showtime Selection**: Various times throughout the day
- **Seat Selection**: Choose number of tickets
- **Digital Tickets**: QR code confirmations

### 👤 **User Management**
- **Profile Dashboard**: View all rentals, bookings, and subscriptions
- **History Tracking**: Complete transaction history
- **Settings**: Manage account preferences and payment methods
- **Statistics**: Usage analytics and viewing habits

## Data Sources

The Home and Movies screens use the OMDb API when `REACT_APP_OMDB_API_KEY` is set.
If no key is provided, the app falls back to local mock data.

## Mock Data

The application uses comprehensive mock data including:
- **6 Featured Movies** with detailed metadata
- **3 Theater Locations** with multiple showtimes
- **Realistic Pricing** for rentals and theater tickets
- **Availability Status** for each viewing option

## Responsive Design

- **Mobile Optimized**: Touch-friendly interface for phones and tablets
- **Tablet Support**: Enhanced layout for medium-screen devices  
- **Desktop Experience**: Full-featured interface for large screens
- **Progressive Enhancement**: Core features work across all devices

## Performance Features

- **Lazy Loading**: Components load on demand
- **Image Optimization**: Responsive images with proper sizing
- **Smooth Animations**: Hardware-accelerated transitions
- **Efficient State Management**: Optimized React Context usage

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Real movie database integration (TMDB API)
- [ ] Social features (reviews, ratings, sharing)
- [ ] Watchlist and favorites
- [ ] Advanced filtering (director, actors, year range)
- [ ] Real payment processing integration
- [ ] Push notifications for new releases
- [ ] Offline mode with service workers
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Movie posters from Unsplash
- Icons by Lucide React
- Design inspiration from modern streaming platforms
- React community for excellent documentation and tools

---

**MovieHub** - Your complete movie entertainment destination! 🍿