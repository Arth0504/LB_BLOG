import { Link } from "react-router-dom";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-title">LB DevBloag</div>

      <div className="footer-text">
        Sharing code, ideas, and creativity.
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/create">Write</Link>
        <Link to="/login">Login</Link>
      </div>

      <div className="footer-text">
        © {new Date().getFullYear()} LB DevBloag. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
