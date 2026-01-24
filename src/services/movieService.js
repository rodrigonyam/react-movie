const OMDB_API_KEY = process.env.REACT_APP_OMDB_API_KEY;
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;
const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const OMDB_PLACEHOLDER_POSTER = 'https://images.unsplash.com/photo-1489599735188-3e17f1c7bb88?w=600&h=900&fit=crop';

const fetchOmdb = async (params) => {
  const url = new URL(OMDB_BASE_URL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error('Failed to fetch OMDb data');
  }
  const data = await response.json();
  if (data.Response === 'False') {
    return null;
  }
  return data;
};

const parseRuntime = (runtime) => {
  if (!runtime || runtime === 'N/A') return 0;
  const match = runtime.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
};

const mapOmdbMovie = (movie) => {
  const genreList = movie.Genre ? movie.Genre.split(',').map(g => g.trim()) : [];
  const rating = movie.imdbRating && movie.imdbRating !== 'N/A' ? Number(movie.imdbRating) : 0;
  return {
    id: movie.imdbID,
    title: movie.Title,
    year: movie.Year ? Number(movie.Year.slice(0, 4)) : 0,
    genre: genreList,
    rating: rating,
    duration: parseRuntime(movie.Runtime),
    description: movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'No description available.',
    poster: movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : OMDB_PLACEHOLDER_POSTER,
    trailer: '',
    streamingPrice: 4.99,
    rentalPrice: 2.99,
    available: {
      streaming: true,
      rental: true,
      theater: false
    }
  };
};

const searchOmdbMovies = async (searchTerm) => {
  if (!OMDB_API_KEY) return [];
  const data = await fetchOmdb({
    apikey: OMDB_API_KEY,
    s: searchTerm,
    type: 'movie'
  });
  return data?.Search || [];
};

const getOmdbMovieById = async (imdbId) => {
  if (!OMDB_API_KEY) return null;
  return fetchOmdb({
    apikey: OMDB_API_KEY,
    i: imdbId,
    plot: 'full'
  });
};

const fetchBackendMovies = async (searchTerm) => {
  if (!API_BASE_URL) return null;
  const url = new URL('/api/movies', API_BASE_URL);
  if (searchTerm) {
    url.searchParams.set('search', searchTerm);
  }
  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error('Failed to fetch backend movies');
  }
  const data = await response.json();
  return data?.results || [];
};

const fetchBackendMovieById = async (imdbId) => {
  if (!API_BASE_URL) return null;
  const url = new URL(`/api/movies/${imdbId}`, API_BASE_URL);
  const response = await fetch(url.toString());
  if (!response.ok) {
    return null;
  }
  return response.json();
};

const applyLocalFilters = (movies, filters = {}) => {
  let filteredMovies = [...movies];

  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredMovies = filteredMovies.filter(movie =>
      movie.title.toLowerCase().includes(searchTerm) ||
      movie.genre.some(g => g.toLowerCase().includes(searchTerm)) ||
      movie.description.toLowerCase().includes(searchTerm)
    );
  }

  if (filters.genre) {
    filteredMovies = filteredMovies.filter(movie =>
      movie.genre.includes(filters.genre)
    );
  }

  if (filters.availability) {
    filteredMovies = filteredMovies.filter(movie =>
      movie.available[filters.availability]
    );
  }

  return filteredMovies;
};

// Mock movie data for demonstration
export const mockMovies = [
  {
    id: 1,
    title: "The Dark Knight",
    year: 2008,
    genre: ["Action", "Crime", "Drama"],
    rating: 9.0,
    duration: 152,
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&h=400&fit=crop",
    trailer: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    streamingPrice: 4.99,
    rentalPrice: 2.99,
    available: {
      streaming: true,
      rental: true,
      theater: false
    }
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    genre: ["Action", "Sci-Fi", "Thriller"],
    rating: 8.8,
    duration: 148,
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "https://images.unsplash.com/photo-1489599735188-3e17f1c7bb88?w=300&h=400&fit=crop",
    trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    streamingPrice: 3.99,
    rentalPrice: 2.49,
    available: {
      streaming: true,
      rental: true,
      theater: false
    }
  },
  {
    id: 3,
    title: "Avengers: Endgame",
    year: 2019,
    genre: ["Action", "Adventure", "Drama"],
    rating: 8.4,
    duration: 181,
    description: "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=300&h=400&fit=crop",
    trailer: "https://www.youtube.com/watch?v=TcMBFSGVi1c",
    streamingPrice: 5.99,
    rentalPrice: 3.99,
    available: {
      streaming: true,
      rental: true,
      theater: false
    }
  },
  {
    id: 4,
    title: "Dune: Part Two",
    year: 2024,
    genre: ["Action", "Adventure", "Sci-Fi"],
    rating: 8.6,
    duration: 166,
    description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=400&fit=crop",
    trailer: "https://www.youtube.com/watch?v=Way9Dexny3w",
    streamingPrice: 6.99,
    rentalPrice: 4.99,
    available: {
      streaming: true,
      rental: true,
      theater: true
    }
  },
  {
    id: 5,
    title: "Oppenheimer",
    year: 2023,
    genre: ["Biography", "Drama", "History"],
    rating: 8.3,
    duration: 180,
    description: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    poster: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=300&h=400&fit=crop",
    trailer: "https://www.youtube.com/watch?v=uYPbbksJxIg",
    streamingPrice: 5.99,
    rentalPrice: 3.99,
    available: {
      streaming: true,
      rental: true,
      theater: true
    }
  },
  {
    id: 6,
    title: "Spider-Man: No Way Home",
    year: 2021,
    genre: ["Action", "Adventure", "Fantasy"],
    rating: 8.2,
    duration: 148,
    description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    poster: "https://images.unsplash.com/photo-1635863138275-d9864d3584eb?w=300&h=400&fit=crop",
    trailer: "https://www.youtube.com/watch?v=JfVOs4VSpmA",
    streamingPrice: 4.99,
    rentalPrice: 2.99,
    available: {
      streaming: true,
      rental: true,
      theater: false
    }
  }
];

export const mockTheaters = [
  {
    id: 1,
    name: "AMC Empire 25",
    address: "234 W 42nd St, New York, NY 10036",
    distance: 2.3,
    showtimes: [
      { time: "10:00 AM", seats: 45, price: 12.99 },
      { time: "1:30 PM", seats: 32, price: 15.99 },
      { time: "4:00 PM", seats: 18, price: 15.99 },
      { time: "7:30 PM", seats: 8, price: 18.99 },
      { time: "10:45 PM", seats: 52, price: 15.99 }
    ]
  },
  {
    id: 2,
    name: "Regal Times Square",
    address: "247 W 42nd St, New York, NY 10036",
    distance: 2.1,
    showtimes: [
      { time: "11:15 AM", seats: 38, price: 13.99 },
      { time: "2:45 PM", seats: 25, price: 16.99 },
      { time: "6:15 PM", seats: 12, price: 19.99 },
      { time: "9:30 PM", seats: 41, price: 16.99 }
    ]
  },
  {
    id: 3,
    name: "Cinemark Downtown",
    address: "789 Main St, Downtown, NY 10001",
    distance: 5.7,
    showtimes: [
      { time: "12:00 PM", seats: 55, price: 11.99 },
      { time: "3:15 PM", seats: 44, price: 14.99 },
      { time: "6:45 PM", seats: 22, price: 17.99 },
      { time: "10:00 PM", seats: 48, price: 14.99 }
    ]
  }
];

// Simulated API service
export class MovieService {
  static async getMovies(filters = {}) {
    const searchTerm = filters.search?.trim() || 'star';

    if (API_BASE_URL) {
      const backendResults = await fetchBackendMovies(searchTerm);
      const detailResults = await Promise.all(
        backendResults.slice(0, 12).map((movie) => fetchBackendMovieById(movie.imdbID))
      );
      const mappedMovies = detailResults.filter(Boolean).map(mapOmdbMovie);
      return applyLocalFilters(mappedMovies, filters);
    }

    if (OMDB_API_KEY) {
      const results = await searchOmdbMovies(searchTerm);
      const detailResults = await Promise.all(
        results.slice(0, 12).map((movie) => getOmdbMovieById(movie.imdbID))
      );
      const mappedMovies = detailResults.filter(Boolean).map(mapOmdbMovie);
      return applyLocalFilters(mappedMovies, filters);
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    return applyLocalFilters(mockMovies, filters);
  }
  
  static async getMovieById(id) {
    if (API_BASE_URL && id && id.startsWith('tt')) {
      const movie = await fetchBackendMovieById(id);
      return movie ? mapOmdbMovie(movie) : null;
    }

    if (OMDB_API_KEY && id && id.startsWith('tt')) {
      const movie = await getOmdbMovieById(id);
      return movie ? mapOmdbMovie(movie) : null;
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    const numericId = Number(id);
    return mockMovies.find(movie => movie.id === numericId);
  }
  
  static async getTheaters(movieId) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockTheaters;
  }
  
  static async rentMovie(movieId, duration = '48h') {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const movie = mockMovies.find(m => m.id === movieId);
    return {
      success: true,
      rentalId: `rental_${Date.now()}`,
      movie: movie,
      duration: duration,
      expiresAt: new Date(Date.now() + (48 * 60 * 60 * 1000)).toISOString()
    };
  }
  
  static async bookTicket(movieId, theaterId, showtime, seats) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      success: true,
      bookingId: `booking_${Date.now()}`,
      movieId,
      theaterId,
      showtime,
      seats,
      totalPrice: showtime.price * seats,
      bookingDate: new Date().toISOString()
    };
  }
}