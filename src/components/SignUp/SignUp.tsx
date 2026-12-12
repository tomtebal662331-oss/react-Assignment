import type { FormEvent } from 'react';
import './SignUp.css';

function SignUp() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="signup-screen">
      <div className="signup-card">
        <h1 className="signup-title">Sign Up</h1>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            className="signup-input"
            type="email"
            name="email"
            placeholder="e-mail"
            aria-label="e-mail"
            autoComplete="email"
            required
          />
          <input
            className="signup-input"
            type="password"
            name="password"
            placeholder="password"
            aria-label="password"
            autoComplete="new-password"
            required
          />
          <input
            className="signup-input"
            type="password"
            name="repeatPassword"
            placeholder="repeat password"
            aria-label="repeat password"
            autoComplete="new-password"
            required
          />

          <div className="signup-actions">
            <button className="signup-button" type="submit">
              Sign up
            </button>
            <a className="signup-license" href="#user-license">
              Read User License Agreement
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}

export default SignUp;
