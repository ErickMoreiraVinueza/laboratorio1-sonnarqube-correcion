const db = require('../config/db'); // aplicando el patron de diseño Repository que pide el documento

class SpaceRepository {
  
  // Buscar todos (con filtro opcional)
  async findAll(search = '') {
    const query = 'SELECT * FROM spaces WHERE number LIKE $1';
    return db.query(query, [`%${search}%`]);
  }

  // Buscar por ID
  async findById(id) {
    const query = 'SELECT * FROM spaces WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  // Crear
  async create(space) {
    const query = 'INSERT INTO spaces (zone_id, number, status) VALUES ($1, $2, $3) RETURNING *';
    const values = [space.zone_id, space.number, space.status];
    return db.query(query, values);
  }

  // Actualizar
  async update(id, space) {
    const query = 'UPDATE spaces SET zone_id = $1, number = $2, status = $3 WHERE id = $4';
    const values = [space.zone_id, space.number, space.status, id];
    return db.query(query, values);
  }

  // Eliminar
  async delete(id) {
    const query = 'DELETE FROM spaces WHERE id = $1';
    return db.query(query, [id]);
  }
}

module.exports = new SpaceRepository();