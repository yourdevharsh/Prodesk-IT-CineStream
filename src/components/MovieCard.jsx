import { useState, useEffect } from "react";

const MovieCard = ({ movie }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://placehold.co/500x750/18181b/71717a?text=No+Poster";

  useEffect(() => {
    const favorites =
      JSON.parse(localStorage.getItem("cinestream-favorites")) || [];
    const isFav = favorites.some((fav) => fav.id === movie.id);
    setIsFavorite(isFav);
  }, [movie.id]);

  const toggleFavorite = () => {
    let favorites =
      JSON.parse(localStorage.getItem("cinestream-favorites")) || [];

    if (isFavorite) {
      favorites = favorites.filter((fav) => fav.id !== movie.id);
    } else {
      favorites.push(movie);
    }

    localStorage.setItem("cinestream-favorites", JSON.stringify(favorites));
    setIsFavorite(!isFavorite);

    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  return (
    <div className="movie-card">
      <img
        src={posterUrl}
        alt={movie.title}
        loading="lazy"
        className="movie-poster"
      />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="movie-year">
          {movie.release_date?.split("-")[0] || "N/A"}
        </p>
        <div className="movie-meta">
          <span className="movie-rating">
            ★ {movie.vote_average?.toFixed(1)}
          </span>
          <button
            onClick={toggleFavorite}
            className={`heart-btn ${isFavorite ? "active" : ""}`}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
