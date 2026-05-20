import { BrowserRouter, Routes, Route, useNavigate, Link } from 'react-router-dom';
import Navbar    from './components/Navbar/page';
import Footer    from './components/Footer/page';
import About     from './pages/About/page';
import Services  from './pages/Services/page';
import Contact   from './pages/Contact/page';
import Login     from './pages/Login/page';
import Signup    from './pages/Signup/page';
import Dashboard from './pages/Dashboard/page';
import './App.css';

function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <h4>Welcome to FitPro</h4>
        <h1>Transform Your Body,<br /><span className="accent">Transform Your Life</span></h1>
        <p>Join thousands of members achieving real results with expert trainers, personalized programs, and a community that keeps you going.</p>
        <div>
          <button className="lg-button" onClick={() => navigate('/signup')}>Start Your Journey</button>
          <Link className="link-button lg-button" to="/services">Explore Programs</Link>
        </div>
      </section>

      {/* STATS */}
      <section>
        <div>
          <div><h2>500+</h2><p>Active Members</p></div>
          <div><h2>20+</h2><p>Training Programs</p></div>
          <div><h2>15+</h2><p>Expert Trainers</p></div>
          <div><h2>5 ★</h2><p>Average Rating</p></div>
        </div>
      </section>

      <main className="page">
        {/* FEATURED PROGRAMS */}
        <section>
          <h4>What We Offer</h4>
          <h2>Featured Training Programs</h2>
          <p>Designed by experts. Engineered for results.</p>
        </section>
        <div className="card-container">
          <div className="card">
            <div>💪</div>
            <h3>Strength Training</h3>
            <p>Build raw power and muscle with progressive overload techniques guided by certified strength coaches.</p>
            <Link to="/services">Learn More →</Link>
          </div>
          <div className="card">
            <div>🔥</div>
            <h3>HIIT Cardio</h3>
            <p>High-intensity intervals to torch fat, boost metabolism, and improve cardiovascular endurance fast.</p>
            <Link to="/services">Learn More →</Link>
          </div>
          <div className="card">
            <div>🧘</div>
            <h3>Yoga &amp; Flexibility</h3>
            <p>Restore balance, enhance mobility, and reduce stress with our mindful yoga and stretching sessions.</p>
            <Link to="/services">Learn More →</Link>
          </div>
        </div>

        {/* WHY FITPRO */}
        <section>
          <h4>Why Choose Us</h4>
          <h2>The FitPro Difference</h2>
        </section>
        <div className="card-container">
          <div className="card">
            <div>🎯</div>
            <h3>Personalized Plans</h3>
            <p>Every member gets a custom workout and nutrition plan tailored to their specific goals and fitness level.</p>
          </div>
          <div className="card">
            <div>🏆</div>
            <h3>Certified Trainers</h3>
            <p>All trainers hold industry-recognised certifications with 5+ years of real-world coaching experience.</p>
          </div>
          <div className="card">
            <div>📊</div>
            <h3>Progress Tracking</h3>
            <p>Monitor your gains and stay motivated with our integrated dashboard and detailed progress reports.</p>
          </div>
        </div>

        {/* TRAINER SPOTLIGHT */}
        <section>
          <h4>Meet the Team</h4>
          <h2>Our Expert Trainers</h2>
        </section>
        <div className="card-container">
          <div className="card">
            <img src="/images/img1.jpeg" alt="Marcus Reid" />
            <h3>Marcus Reid</h3>
            <h4>Strength &amp; Power</h4>
            <p>10 years coaching elite athletes in powerlifting and functional strength.</p>
            <a href="#">View Profile →</a>
          </div>
          <div className="card">
            <img src="/images/img2.jpeg" alt="Sofia Alvarez" />
            <h3>Sofia Alvarez</h3>
            <h4>HIIT &amp; Cardio</h4>
            <p>Former national athlete, expert in high-performance cardio conditioning.</p>
            <a href="#">View Profile →</a>
          </div>
          <div className="card">
            <img src="/images/img3.jpeg" alt="Liam Chen" />
            <h3>Liam Chen</h3>
            <h4>Yoga &amp; Wellness</h4>
            <p>Certified yoga instructor passionate about holistic wellness and mindfulness.</p>
            <a href="#">View Profile →</a>
          </div>
        </div>
      </main>

      {/* CTA BANNER */}
      <section>
        <h2>Ready to Start Your Fitness Journey?</h2>
        <p>Join FitPro today and get your first week free. No contracts. No excuses.</p>
        <button className="lg-button" onClick={() => navigate('/signup')}>Get Started Free</button>
      </section>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/about"     element={<About />} />
        <Route path="/services"  element={<Services />} />
        <Route path="/contact"   element={<Contact />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/signup"    element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
