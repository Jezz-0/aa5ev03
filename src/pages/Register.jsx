import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';

const apiBaseUrl = '/api';

const Register = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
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
      message: 'Creando tu cuenta...',
    });

    try {
      const response = await fetch(`${apiBaseUrl}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message ?? 'No se pudo completar el registro.');
      }

      setStatus({
        type: 'success',
        message: result.message ?? 'Registro exitoso.',
      });

      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        password: '',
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
      <section className="auth-card" aria-labelledby="register-title">
        <header>
          <h1 id="register-title" className="auth-title">
            Megabyte
          </h1>
          <p className="auth-subtitle">Crear cuenta</p>
        </header>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="register-name">
            Nombre
          </label>
          <input
            id="register-name"
            className="auth-input"
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />

          <label className="sr-only" htmlFor="register-email">
            Email
          </label>
          <input
            id="register-email"
            className="auth-input"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label className="sr-only" htmlFor="register-phone">
            Teléfono
          </label>
          <input
            id="register-phone"
            className="auth-input"
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            value={formData.telefono}
            onChange={handleChange}
            required
          />

          <label className="sr-only" htmlFor="register-password">
            Contraseña
          </label>
          <input
            id="register-password"
            className="auth-input"
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={1}
            maxLength={50}
          />

          <button className="auth-button" type="submit" disabled={status.type === 'pending'}>
            Registrarme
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

        <Link className="auth-link" to="/login">
          Ya tengo una cuenta
        </Link>
      </section>
    </div>
  );
};

export default Register;

