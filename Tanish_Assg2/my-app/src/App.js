import { useState } from 'react';
import './App.css';

function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: ''
  });
  const [error, setError] = useState('');

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError('');
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.password.length < 6) {
      setError('Please use a password with at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('The passwords do not match. Please check them.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Tanish home">
          <span className="brand-mark">T</span>
          <span>tanish<span className="brand-dot">.</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#benefits">Why join</a>
          <a className="nav-cta" href="#register">Create account</a>
        </nav>
      </header>

      <main id="home" className="hero">
        <section className="intro" id="benefits">
          <div className="eyebrow"><span className="eyebrow-line" /> A PLACE TO GET STARTED</div>
          <h1>Make room for<br /><span>what's next.</span></h1>
          <p className="intro-copy">
            Create your account in a few simple steps and get started with a
            cleaner, more personal online experience.
          </p>
          <div className="feature-list">
            <div className="feature">
              <span className="feature-icon">01</span>
              <div><strong>Quick setup</strong><small>A simple form that takes just a moment.</small></div>
            </div>
            <div className="feature">
              <span className="feature-icon">02</span>
              <div><strong>Your details, your space</strong><small>Use your information to set up your profile.</small></div>
            </div>
            <div className="feature">
              <span className="feature-icon">03</span>
              <div><strong>Ready when you are</strong><small>Review your details before submitting.</small></div>
            </div>
          </div>
        </section>

        <section className="form-card" id="register">
          <div className="card-heading">
            <div>
              <p className="card-kicker">LET'S BEGIN</p>
              <h2>Create your account</h2>
              <p className="card-subtitle">Enter your details below to sign up.</p>
            </div>
            <div className="card-symbol">↗</div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input id="fullName" name="fullName" type="text" placeholder="e.g. Tanish"
                value={form.fullName} onChange={updateField} autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com"
                value={form.email} onChange={updateField} autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone number <span className="optional">OPTIONAL</span></label>
              <input id="phone" name="phone" type="tel" placeholder="Enter your phone number"
                value={form.phone} onChange={updateField} autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type={showPassword ? 'text' : 'password'}
                placeholder="At least 6 characters" value={form.password}
                onChange={updateField} autoComplete="new-password" required minLength="6" />
            </div>
            <div className="field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input id="confirmPassword" name="confirmPassword"
                type={showPassword ? 'text' : 'password'} placeholder="Enter password again"
                value={form.confirmPassword} onChange={updateField}
                autoComplete="new-password" required />
            </div>

            <label className="show-password">
              <input type="checkbox" checked={showPassword}
                onChange={(event) => setShowPassword(event.target.checked)} />
              <span>Show password</span>
            </label>

            {error && <p className="form-message error" role="alert">{error}</p>}
            {submitted && (
              <div className="form-message success" role="status">
                <strong>You're all set, {form.fullName.split(' ')[0]}!</strong>
                <span>Your details have been validated successfully.</span>
              </div>
            )}

            <button className="submit-btn" type="submit">
              Create account <span>→</span>
            </button>
            <p className="terms">By continuing, you agree to the basic terms of this demo.</p>
          </form>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Tanish</span>
        <span>Built with React <span className="footer-heart">♥</span></span>
      </footer>
    </div>
  );
}

export default App;
