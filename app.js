const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
app.use(bodyParser.json());

// Conexión a MongoDB
mongoose.connect('mongodb://localhost/contactsDB')
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error de conexión a MongoDB:', err));

// Rutas
app.use('/api/contacts', contactRoutes);

// Servidor
app.listen(3000, () => console.log('API REST corriendo en http://localhost:3000'));
