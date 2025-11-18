import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';

const apiBaseUrl = '/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
  });

  const handleChange = ({ target }) => {
    const { name, value } = target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
    setStatus({
      type: 'idle',
      message: '',
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({
      type: 'pending',
      message: 'Validando credenciales...',
    });

    try {
      const response = await fetch(`${apiBaseUrl}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message ?? 'No se pudo iniciar sesión.');
      }

      setStatus({
        type: 'success',
        message: result.message ?? 'Inicio de sesión correcto.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message,
      });
    }
  };

  return (
    <div className="auth-wrapper">
      <section className="auth-card" aria-labelledby="login-title">
        <header>
          <h1 id="login-title" className="auth-title">
            Megabyte
          </h1>
          <p className="auth-subtitle">Iniciar sesión</p>
        </header>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            className="auth-input"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label className="sr-only" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            className="auth-input"
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={1}
            maxLength={50}
          />

          <button className="auth-button" type="submit" disabled={status.type === 'pending'}>
            Entrar
          </button>
        </form>

        {status.message !== '' ? (
          <p
            className={`auth-status auth-status--${status.type === 'error' ? 'error' : 'success'}`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </p>
        ) : null}

        <Link className="auth-link" to="/register">
          Crear cuenta
        </Link>
      </section>
    </div>
  );
};

export default Login;

