const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  // Aquí se guarda la contraseña ya encriptada, nunca en texto normal
  password: { type: String, required: true }
});

module.exports = mongoose.model('Usuario', usuarioSchema);