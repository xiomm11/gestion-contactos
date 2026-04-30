const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Obtener todos los contactos
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener contactos' });
  }
});

// Crear un nuevo contacto
router.post('/', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.status(201).json(newContact);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear contacto' });
  }
});

module.exports = router;
