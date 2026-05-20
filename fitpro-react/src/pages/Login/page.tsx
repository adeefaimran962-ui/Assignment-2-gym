import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert('Login successful! Redirecting to dashboard...');
    navigate('/dashboard');
  }

  return (
    <main className="page">
      <div className="form-container">
        <div>
          <div>🔐</div>
          <h2>Welcome Back</h2>
          <p>Sign in to your FitPro account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} required />
          </div>
          <div>
            <label>
              <input type="checkbox" id="remember" name="remember" checked={form.remember} onChange={handleChange} /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>
          <button type="submit">Sign In</button>
        </form>

        <p>Don't have an account? <Link to="/signup">Create one free →</Link></p>
      </div>
    </main>
  );
}
