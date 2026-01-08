const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');

const spacesRoutes = require('../routes/spaces');
const zonesRoutes = require('../routes/zones');

const spaceRepository = require('../repositories/SpaceRepository');
const zoneRepository = require('../repositories/ZoneRepository');

jest.mock('../repositories/SpaceRepository');
jest.mock('../repositories/ZoneRepository');

const app = express();
app.use(bodyParser.json());
app.use((err, req, res, next) => {
    res.status(500).send(err.message);
});

app.use('/spaces', spacesRoutes);
app.use('/zones', zonesRoutes);

describe('API Routes Testing', () => {

  // --- TEST DE SPACES ---
  describe('Spaces Routes', () => {
    // 1. GET ALL
    test('GET /spaces debería devolver lista', async () => {
      spaceRepository.findAll.mockResolvedValue({ rows: [] });
      const res = await request(app).get('/spaces');
      expect(res.statusCode).toEqual(200);
    });

    // 2. GET ONE
    test('GET /spaces/:id debería devolver un espacio', async () => {
      spaceRepository.findById.mockResolvedValue({ id: 1, number: 'A1' });
      const res = await request(app).get('/spaces/1');
      expect(res.statusCode).toEqual(200);
    });

    // 3. POST
    test('POST /spaces debería crear', async () => {
      spaceRepository.create.mockResolvedValue({ rows: [] });
      const res = await request(app).post('/spaces').send({ zone_id: 1, number: 'B2', status: 'free' });
      expect(res.statusCode).toEqual(201);
    });

    // 4. PUT
    test('PUT /spaces/:id debería actualizar', async () => {
      spaceRepository.update.mockResolvedValue({});
      const res = await request(app).put('/spaces/1').send({ zone_id: 1, number: 'B2', status: 'occupied' });
      expect(res.statusCode).toEqual(200);
    });

    // 5. DELETE
    test('DELETE /spaces/:id debería borrar', async () => {
      spaceRepository.delete.mockResolvedValue({});
      const res = await request(app).delete('/spaces/1');
      expect(res.statusCode).toEqual(200);
    });
  });

  // --- TEST DE ZONES ---
  describe('Zones Routes', () => {
    // 1. GET ALL
    test('GET /zones debería devolver lista', async () => {
      zoneRepository.findAll.mockResolvedValue({ rows: [] });
      const res = await request(app).get('/zones');
      expect(res.statusCode).toEqual(200);
    });

    // 2. GET ONE
    test('GET /zones/:id debería devolver una zona', async () => {
      zoneRepository.findById.mockResolvedValue({ id: 1, name: 'VIP' });
      const res = await request(app).get('/zones/1');
      expect(res.statusCode).toEqual(200);
    });

    // 3. POST
    test('POST /zones debería crear', async () => {
      zoneRepository.create.mockResolvedValue({ rows: [] });
      const res = await request(app).post('/zones').send({ name: 'Norte', description: 'Desc' });
      expect(res.statusCode).toEqual(201);
    });

    // 4. PUT
    test('PUT /zones/:id debería actualizar', async () => {
      zoneRepository.update.mockResolvedValue({});
      const res = await request(app).put('/zones/1').send({ name: 'Norte Edit', description: 'Desc' });
      expect(res.statusCode).toEqual(200);
    });

    // 5. DELETE
    test('DELETE /zones/:id debería borrar', async () => {
      zoneRepository.delete.mockResolvedValue({});
      const res = await request(app).delete('/zones/1');
      expect(res.statusCode).toEqual(200);
    });
  });
});