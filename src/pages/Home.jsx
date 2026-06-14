import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import AiSearch from "../components/AiSearch";
import { useDebounce } from "../hooks/useDebounce";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const debouncedQuery = useDebounce(query, 500);
  const observer = useRef();

  const TMDB_KEY = import.meta.env.VITE_TMDB_KEY;
  const BASE_URL = "https://api.themoviedb.org/3";

  const fetchMovies = useCallback(
    async (searchQuery, pageNum, reset = false) => {
      setLoading(true);
      try {
        const endpoint = searchQuery
          ? `${BASE_URL}/search/movie?api_key=${TMDB_KEY}&query=${searchQuery}&page=${pageNum}`
          : `${BASE_URL}/movie/popular?api_key=${TMDB_KEY}&page=${pageNum}`;

        const response = await axios.get(endpoint);
        const newMovies = response.data.results;

        setMovies((prev) => (reset ? newMovies : [...prev, ...newMovies]));
        setHasMore(response.data.page < response.data.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    },
    [TMDB_KEY],
  );

  useEffect(() => {
    setPage(1);
    fetchMovies(debouncedQuery, 1, true);
  }, [debouncedQuery, fetchMovies]);

  useEffect(() => {
    if (page > 1) {
      fetchMovies(debouncedQuery, page, false);
    }
  }, [page, debouncedQuery, fetchMovies]);

  const lastMovieElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, hasMore],
  );

  const handleAiRecommendation = (movieTitle) => {
    setQuery(movieTitle);
  };

  return (
    <div className="home-container">
      <div className="search-section">
        <input
          type="text"
          className="standard-search"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <AiSearch onAiRecommendation={handleAiRecommendation} />
      </div>

      <div className="movie-grid">
        {movies.map((movie, index) => {
          if (movies.length === index + 1) {
            return (
              <div ref={lastMovieElementRef} key={movie.id}>
                <MovieCard movie={movie} />
              </div>
            );
          }
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>

      {loading && <div className="loader">Loading more content...</div>}
    </div>
  );
};

export default Home;
