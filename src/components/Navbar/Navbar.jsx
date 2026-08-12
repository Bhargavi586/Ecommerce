import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  User,
  Sun,
  Moon,
  Search,
  LogOut,
} from "lucide-react";
import "./Navbar.css";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search)}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-theme");
  };

  return (
    <>
      {/* Top Navbar */}
      <div className="navbar-top">
        <Link to="/" className="brand">
          <span className="brand-icon">🪷</span>

          <div>
            <h1>Saree Elegance</h1>
            <p>TRADITION MEETS TREND</p>
          </div>
        </Link>

        {/* Search only after login */}
        {user && (
          <form className="navbar-search" onSubmit={handleSearch}>
            <Search size={18} className="search-icon" />

            <input
              type="text"
              placeholder="Search sarees, kurtis, lehengas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">Search</button>
          </form>
        )}

        <div className="navbar-actions">
          {user && (
            <>
              <Link to="/wishlist" className="action-item">
                <div className="icon-wrap">
                  <Heart size={20} />
                </div>
                <span>Wishlist</span>
              </Link>

              <Link to="/cart" className="action-item">
                <div className="icon-wrap">
                  <ShoppingCart size={20} />
                </div>
                <span>Cart</span>
              </Link>
            </>
          )}

          <Link to={user ? "/profile" : "/login"} className="action-item">
            <div className="icon-wrap">
              <User size={20} />
            </div>

            <span>{user ? user.username : "Account"}</span>
          </Link>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
          >
            {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>

      {/* Bottom Navbar */}
      <nav className="navbar-links">
        <div className="nav-left">
          <NavLink to="/">Home</NavLink>

          {user && (
            <>
              <NavLink to="/shop">Shop</NavLink>

              

              <NavLink to="/cart">Cart</NavLink>

              <NavLink to="/wishlist">Wishlist</NavLink>

              <NavLink to="/orders">Orders</NavLink>
            </>
          )}
        </div>

        <div className="nav-right">
          {user ? (
            <button
              type="button"
              className="logout-btn"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <>
              <Link to="/register" className="nav-btn">
                Sign Up
              </Link>

              <Link to="/login" className="nav-btn login-btn">
                Login
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;