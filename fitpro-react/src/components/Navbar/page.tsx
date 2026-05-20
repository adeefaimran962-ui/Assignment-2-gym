import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const navigate = useNavigate();

  useEffect(() => {
    const saved = (localStorage.getItem('fitpro-theme') as 'dark' | 'light') || 'dark';
    setTheme(saved);
    document.body.setAttribute('data-theme', saved);
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.body.setAttribute('data-theme', next);
    localStorage.setItem('fitpro-theme', next);
  }

  function toggleMenu() {
    setMenuOpen(prev => !prev);
  }

  return (
    <nav>
      <Link to="/">Fit<span className="accent">Pro</span></Link>

      <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

      <ul className={menuOpen ? 'open' : ''}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li className="dropdown">
          <a href="#">Programs ▾</a>
          <div className="dropdown-menu">
            <Link to="/services" onClick={() => setMenuOpen(false)}>All Programs</Link>
          </div>
        </li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        <li><Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link></li>
        <li>
          <Link to="/dashboard" className="accent" style={{ fontWeight: 800 }} onClick={() => setMenuOpen(false)}>
            Dashboard
          </Link>
        </li>
        <li>
          <button onClick={() => { setMenuOpen(false); navigate('/signup'); }}>Join Now</button>
        </li>
        <li>
          <button id="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </li>
      </ul>
    </nav>
  );
}
