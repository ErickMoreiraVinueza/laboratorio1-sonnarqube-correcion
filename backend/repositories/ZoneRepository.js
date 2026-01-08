const db = require('../config/db');

class ZoneRepository {
  
  // Buscar todas (con filtro opcional)
  async findAll(search = '') {
    const query = 'SELECT * FROM zones WHERE name LIKE $1';
    return db.query(query, [`%${search}%`]);
  }

  // Buscar por ID
  async findById(id) {
    const query = 'SELECT * FROM zones WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  // Crear
  async create(zone) {
    const query = 'INSERT INTO zones (name, description) VALUES ($1, $2) RETURNING *';
    const values = [zone.name, zone.description];
    return db.query(query, values);
  }

  // Actualizar
  async update(id, zone) {
    const query = 'UPDATE zones SET name = $1, description = $2 WHERE id = $3';
    const values = [zone.name, zone.description, id];
    return db.query(query, values);
  }

  // Eliminar
  async delete(id) {
    const query = 'DELETE FROM zones WHERE id = $1';
    return db.query(query, [id]);
  }
}

module.exports = new ZoneRepository();