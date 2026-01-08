require('dotenv').config();
const { Pool } = require('pg');

class DatabaseService {
  constructor() {
    this.pool = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    });
    console.log('🔌 Conexión a Base de Datos Inicializada');
  }

  async query(text, params) {
    try {
      const res = await this.pool.query(text, params);
      return res;
    } catch (error) {
      console.error('Error executing query', error);
      throw error;
    }
  }
}

// Singleton una sola instancia
const dbInstance = new DatabaseService();

// Se congela el objeto para evitar modificaciones
Object.freeze(dbInstance);

module.exports = dbInstance;