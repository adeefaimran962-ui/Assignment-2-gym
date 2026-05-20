import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h1>Fit<span className="accent">Pro</span></h1>
          <p>Train Hard. Live Strong.<br />Your peak fitness journey starts here.</p>
        </div>
        <div>
          <h2>Navigate</h2>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Programs</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Account</h2>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <div>
          <h2>Contact Us</h2>
          <p>📍 123 Fitness Ave, Sports City</p>
          <p>📞 +1 (555) 987-6543</p>
          <p>✉️ hello@fitpro.com</p>
        </div>
      </div>
      <p>© 2026 FitPro. All rights reserved.</p>
    </footer>
  );
}
