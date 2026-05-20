import { useNavigate } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      {/* PAGE BANNER */}
      <section className="hero">
        <h4>Our Story</h4>
        <h1>About <span className="accent">FitPro</span></h1>
        <p>Built by athletes, for athletes. We exist to make world-class fitness coaching accessible to everyone.</p>
      </section>

      <main className="page">
        {/* MISSION */}
        <section>
          <div>
            <h4>Our Mission</h4>
            <h2>Empowering Every Body to Move Better</h2>
            <p>FitPro was founded on a single belief — fitness should never be a privilege. Since 2018, we have helped thousands of people from all walks of life discover their strength, build lasting habits, and achieve goals they once thought impossible.</p>
            <p>We combine cutting-edge exercise science with human-centred coaching to deliver results that are real, sustainable, and life-changing.</p>
            <button onClick={() => navigate('/signup')}>Join the Movement</button>
          </div>
          <div>
            <div>
              <h3>🎯 Expert-Led</h3>
              <p>Every program is crafted and reviewed by certified professionals with proven track records.</p>
            </div>
            <div>
              <h3>🌍 Inclusive Community</h3>
              <p>We welcome everyone — beginners to elite athletes — in a supportive, judgement-free environment.</p>
            </div>
            <div>
              <h3>📈 Results Driven</h3>
              <p>Data-backed training and nutrition strategies that deliver measurable, lasting results.</p>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section>
          <div>
            <div><h2>2018</h2><p>Founded</p></div>
            <div><h2>500+</h2><p>Members</p></div>
            <div><h2>15+</h2><p>Trainers</p></div>
            <div><h2>20+</h2><p>Programs</p></div>
            <div><h2>98%</h2><p>Satisfaction</p></div>
          </div>
        </section>

        {/* VALUES */}
        <section>
          <h4>What We Stand For</h4>
          <h2>Our Core Values</h2>
        </section>
        <div className="card-container">
          <div className="card">
            <div>💡</div>
            <h3>Innovation</h3>
            <p>We constantly evolve our methods using the latest research in sports science and human performance.</p>
          </div>
          <div className="card">
            <div>🤝</div>
            <h3>Integrity</h3>
            <p>Honest coaching, transparent pricing, and real results — no gimmicks, no shortcuts.</p>
          </div>
          <div className="card">
            <div>❤️</div>
            <h3>Passion</h3>
            <p>We genuinely love what we do, and that passion translates into extraordinary care for every member.</p>
          </div>
        </div>
      </main>

      {/* CTA */}
      <section>
        <h2>Become Part of Our Story</h2>
        <p>Start your transformation today with FitPro's expert coaching and vibrant community.</p>
        <button className="lg-button" onClick={() => navigate('/signup')}>Get Started Free</button>
      </section>
    </>
  );
}
