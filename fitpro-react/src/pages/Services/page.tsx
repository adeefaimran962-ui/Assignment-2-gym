import { useNavigate } from 'react-router-dom';

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      {/* PAGE BANNER */}
      <section className="hero">
        <h4>Programs &amp; Services</h4>
        <h1>Train Smarter with <span className="accent">FitPro</span></h1>
        <p>Science-backed programs crafted for every fitness level — from beginner to elite competitor.</p>
      </section>

      <main className="page">
        <div className="card-container">
          <div className="card">
            <div>💪</div>
            <h3>Strength Training</h3>
            <p><span>Level:</span> Beginner – Advanced</p>
            <p><span>Duration:</span> 60 min / session</p>
            <p>Progressive overload programming to build raw power, functional strength, and muscle mass guided by certified coaches.</p>
            <a onClick={() => navigate('/signup')} href="#">Enrol Now →</a>
          </div>
          <div className="card">
            <div>🔥</div>
            <h3>HIIT Cardio</h3>
            <p><span>Level:</span> Intermediate – Advanced</p>
            <p><span>Duration:</span> 45 min / session</p>
            <p>High-intensity intervals that maximise calorie burn, boost metabolism, and build elite cardiovascular endurance.</p>
            <a onClick={() => navigate('/signup')} href="#">Enrol Now →</a>
          </div>
          <div className="card">
            <div>🧘</div>
            <h3>Yoga &amp; Flexibility</h3>
            <p><span>Level:</span> All Levels</p>
            <p><span>Duration:</span> 60 min / session</p>
            <p>Mindful movement for improved flexibility, stress relief, injury prevention, and total body recovery.</p>
            <a onClick={() => navigate('/signup')} href="#">Enrol Now →</a>
          </div>
          <div className="card">
            <div>🥊</div>
            <h3>Boxing &amp; Combat</h3>
            <p><span>Level:</span> Beginner – Intermediate</p>
            <p><span>Duration:</span> 50 min / session</p>
            <p>Full-body boxing fundamentals combining cardio conditioning, coordination, and core power — no experience needed.</p>
            <a onClick={() => navigate('/signup')} href="#">Enrol Now →</a>
          </div>
          <div className="card">
            <div>🏃</div>
            <h3>CrossFit &amp; Endurance</h3>
            <p><span>Level:</span> Intermediate – Elite</p>
            <p><span>Duration:</span> 60 min / session</p>
            <p>Varied functional movements at high intensity to develop all-round athletic capacity and mental toughness.</p>
            <a onClick={() => navigate('/signup')} href="#">Enrol Now →</a>
          </div>
          <div className="card">
            <div>🍏</div>
            <h3>Nutrition Coaching</h3>
            <p><span>Level:</span> All Levels</p>
            <p><span>Duration:</span> 1-on-1 Weekly</p>
            <p>Personalised meal planning and macro guidance from certified sports nutritionists to fuel your performance goals.</p>
            <a onClick={() => navigate('/signup')} href="#">Enrol Now →</a>
          </div>
        </div>

        {/* CONSULTATION BOX */}
        <section>
          <h2>Not Sure Which Program to Choose?</h2>
          <p>Book a free 30-minute consultation with one of our trainers and we'll build the perfect plan for your goals.</p>
          <button onClick={() => navigate('/contact')}>Book Free Consultation</button>
        </section>
      </main>
    </>
  );
}
