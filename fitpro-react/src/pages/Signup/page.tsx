import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fname: '', lname: '', email: '', phone: '', goal: '',
    password: '', confirm: '', terms: false
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    setForm({ ...form, [name]: type === 'checkbox' ? target.checked : value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      alert('Passwords do not match.');
      return;
    }
    alert('Account created! Welcome to FitPro!');
    navigate('/dashboard');
  }

  return (
    <main className="page">
      <div className="form-container" id="signup-form">
        <div>
          <div>🚀</div>
          <h2>Join FitPro Free</h2>
          <p>Create your account and start today</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div>
            <div>
              <label htmlFor="fname">First Name</label>
              <input type="text" id="fname" name="fname" placeholder="John" value={form.fname} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="lname">Last Name</label>
              <input type="text" id="lname" name="lname" placeholder="Doe" value={form.lname} onChange={handleChange} required />
            </div>
          </div>
          <div>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" placeholder="+1 (555) 000-0000" value={form.phone} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="goal">Primary Fitness Goal</label>
            <div className="select-container">
              <select id="goal" name="goal" value={form.goal} onChange={handleChange}>
                <option value="">Select your goal...</option>
                <option value="loss">Weight Loss</option>
                <option value="muscle">Muscle Building</option>
                <option value="endurance">Endurance &amp; Cardio</option>
                <option value="flexibility">Flexibility &amp; Wellness</option>
                <option value="sport">Sport Performance</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Min. 8 characters" value={form.password} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="confirm">Confirm Password</label>
            <input type="password" id="confirm" name="confirm" placeholder="Re-enter your password" value={form.confirm} onChange={handleChange} required />
          </div>
          <div>
            <label>
              <input type="checkbox" id="terms" name="terms" checked={form.terms} onChange={handleChange} required />
              I agree to the <a href="#">Terms &amp; Conditions</a>
            </label>
          </div>
          <button type="submit">Create My Account</button>
        </form>

        <p>Already have an account? <Link to="/login">Sign in →</Link></p>
      </div>
    </main>
  );
}
