const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// POST /auth/registro
async function registro(req, res) {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'nombre, email y password son obligatorios' });
    }

    const emailLimpio = email.trim().toLowerCase();

    const existe = await Usuario.findOne({ email: emailLimpio });
    if (existe) {
      return res.status(400).json({ error: 'Ese email ya está registrado' });
    }

    // Encripta la contraseña antes de guardarla
    const passwordEncriptada = await bcrypt.hash(password, 10);

    const usuario = await Usuario.create({
      nombre,
      email: emailLimpio,
      password: passwordEncriptada
    });

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente',
      usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email }
    });
  } catch (err) {
    res.status(500).json({ error: 'Error del servidor' });
  }
}

// POST /auth/login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'email y password son obligatorios' });
    }

    const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() });
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    // Compara la contraseña escrita con la encriptada que está guardada
    const coincide = await bcrypt.compare(password, usuario.password);
    if (!coincide) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    // Crea el token, que dura 1 hora
    const token = jwt.sign(
      { id: usuario._id, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ mensaje: 'Login correcto', token });
  } catch (err) {
    res.status(500).json({ error: 'Error del servidor' });
  }
}

module.exports = { registro, login };