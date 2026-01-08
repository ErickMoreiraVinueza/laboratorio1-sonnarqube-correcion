const express = require('express'); // usando el SRP ya que ahora este archivo solo recibe y responde las peticiones, eliminando el codigo duplicado tambien
const router = express.Router();
const spaceRepository = require('../repositories/SpaceRepository');

// Obtener todos espacios
router.get('/', async (req, res, next) => {
  try {
    const search = req.query.search;
    const result = await spaceRepository.findAll(search);
    res.json(result.rows);
  } catch (err) {
    next(err); // se pasa el error al middleware centralizado de server.js
  }
});

// Obtener un espacio
router.get('/:id', async (req, res, next) => {
  try {
    const space = await spaceRepository.findById(req.params.id);
    if (!space) {
        return res.status(404).json({ message: 'Space not found' });
    }
    res.json(space);
  } catch (err) {
    next(err);
  }
});

// Crear un espacio
router.post('/', async (req, res, next) => {
  try {
    // Validacion basica de entrada (Buenas practicas)
    if (!req.body.number || !req.body.zone_id) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    
    await spaceRepository.create(req.body);
    res.status(201).json({ success: true, message: 'Space created' });
  } catch (err) {
    next(err);
  }
});

// Actualizar espacio
router.put('/:id', async (req, res, next) => {
  try {
    await spaceRepository.update(req.params.id, req.body);
    res.json({ message: 'Space updated' });
  } catch (err) {
    next(err);
  }
});

// Eliminar espacio
router.delete('/:id', async (req, res, next) => {
  try {
    await spaceRepository.delete(req.params.id);
    res.json({ message: 'Space deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;