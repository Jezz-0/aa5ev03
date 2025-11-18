const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const port = 3000;

const pool = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'aa5ev03',
});

app.use(cors());
app.use(express.json());
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son obligatorios.' });
  }

  try {
    const [rows] = await pool
      .promise()
      .query('SELECT `id`, `email` FROM `usuarios` WHERE email = ? AND password = ?', [email, password]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    return res.json({ message: 'Inicio de sesión correcto.' });
  } catch (error) {
    console.error('Error al validar credenciales', error);
    return res.status(500).json({ message: 'Error interno del servidor.' });
  }
});

app.post('/api/register', async (req, res) => {
  const { nombre, email, telefono, password } = req.body;

  if (!nombre || !email || !telefono || !password) {
    return res
      .status(400)
      .json({ message: 'Nombre, email, teléfono y contraseña son obligatorios.' });
  }

  try {
    const [rows] = await pool
      .promise()
      .query(
        'INSERT INTO `usuarios` (`nombre`, `email`, `password`, `telefono`) VALUES (?, ?, ?, ?)',
        [nombre, email, password, telefono],
      );

    if (rows.affectedRows === 0) {
      return res.status(500).json({ message: 'No se pudo completar el registro.' });
    }

    return res.status(201).json({ message: 'Registro exitoso.' });
  } catch (error) {
    console.error('Error al registrar usuario', error);
    return res.status(500).json({ message: 'Error interno del servidor.' });
  }
});

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  return res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`Servidor disponible en http://localhost:${port}`);
});
