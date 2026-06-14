import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = () => {
    const savedFavs =
      JSON.parse(localStorage.getItem("cinestream-favorites")) || [];
    setFavorites(savedFavs);
  };

  useEffect(() => {
    loadFavorites();
    window.addEventListener("favoritesUpdated", loadFavorites);
    return () => window.removeEventListener("favoritesUpdated", loadFavorites);
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <h2>No Favorites Yet</h2>
        <p>Start exploring and heart your favorite movies to see them here.</p>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <h2>My Watchlist</h2>
      <div className="movie-grid">
        {favorites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
