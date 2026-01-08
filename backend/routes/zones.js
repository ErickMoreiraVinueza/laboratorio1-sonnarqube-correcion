const express = require('express');
const router = express.Router();
const zoneRepository = require('../repositories/ZoneRepository');

// Obtener todas las zonas 
router.get('/', async (req, res, next) => {
  try {
    const search = req.query.search;
    const result = await zoneRepository.findAll(search);
    res.json(result.rows);
  } catch (err) {
    next(err); // Delegamos el error al manejador seguro
  }
});

// Obtener una zona
router.get('/:id', async (req, res, next) => {
  try {
    const zone = await zoneRepository.findById(req.params.id);
    if (!zone) {
        return res.status(404).json({ message: 'Zone not found' });
    }
    res.json(zone);
  } catch (err) {
    next(err);
  }
});

// Crear una zona
router.post('/', async (req, res, next) => {
  try {
    // Validación básica (Buenas prácticas)
    if (!req.body.name) {
        return res.status(400).json({ message: 'Name is required' });
    }

    await zoneRepository.create(req.body);
    res.status(201).json({ success: true, message: 'Zone created' });
  } catch (err) {
    next(err);
  }
});

// Actualizar zona
router.put('/:id', async (req, res, next) => {
  try {
    await zoneRepository.update(req.params.id, req.body);
    res.json({ success: true, message: 'Zone updated' });
  } catch (err) {
    next(err);
  }
});

// Eliminar zona
router.delete('/:id', async (req, res, next) => {
  try {
    await zoneRepository.delete(req.params.id);
    res.json({ success: true, message: 'Zone deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;