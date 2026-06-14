import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        CineStream
      </Link>
      <div className="nav-links">
        <Link to="/">Explore</Link>
        <Link to="/favorites">My Favorites</Link>
      </div>
    </nav>
  );
};

export default Navbar;
