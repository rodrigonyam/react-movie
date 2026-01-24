const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fetch = require('node-fetch');

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;
const omdbApiKey = process.env.OMDB_API_KEY;
const omdbBaseUrl = 'https://www.omdbapi.com/';

app.use(cors());
app.use(express.json());

const fetchOmdb = async (params) => {
  const url = new URL(omdbBaseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error('Failed to fetch OMDb data');
  }

  return response.json();
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/movies', async (req, res) => {
  try {
    if (!omdbApiKey) {
      return res.status(500).json({ error: 'OMDB_API_KEY is not configured' });
    }

    const search = req.query.search || 'star';
    const data = await fetchOmdb({
      apikey: omdbApiKey,
      s: search,
      type: 'movie'
    });

    if (!data || data.Response === 'False') {
      return res.json({ results: [] });
    }

    return res.json({ results: data.Search || [] });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

app.get('/api/movies/:id', async (req, res) => {
  try {
    if (!omdbApiKey) {
      return res.status(500).json({ error: 'OMDB_API_KEY is not configured' });
    }

    const { id } = req.params;
    const data = await fetchOmdb({
      apikey: omdbApiKey,
      i: id,
      plot: 'full'
    });

    if (!data || data.Response === 'False') {
      return res.status(404).json({ error: 'Movie not found' });
    }

    return res.json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch movie details' });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
