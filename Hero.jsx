import { Link } from "react-router-dom";
import "./hero.css";

const Hero = () => {
  const token = localStorage.getItem("token");

  return (
    <div className="hero">
      <h1 className="hero-title">
        Welcome to <span>LB DevBloag</span>
      </h1>

      <p className="hero-subtitle">
        A modern developer blog where ideas, code, and creativity meet.
        Read, write, and share knowledge with the world.
      </p>

      <div className="hero-actions">
        {token ? (
          <Link to="/create">
            <button className="hero-btn primary-btn">
              Write a Blog
            </button>
          </Link>
        ) : (
          <>
            <Link to="/login">
              <button className="hero-btn primary-btn">
                Get Started
              </button>
            </Link>

            <Link to="/register">
              <button className="hero-btn secondary-btn">
                Register
              </button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Hero;
