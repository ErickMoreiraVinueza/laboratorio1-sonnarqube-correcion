require('dotenv').config(); // lo instalamos con el npm y sirve para cargar las variables de entorno
const { Pool } = require('pg');

class DatabaseService {
  constructor() {
    if (!DatabaseService.instance) { // para seguir el principio singleton y permitir una sola instancia
      this.pool = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT,
      });
      console.log('Conexión a Base de Datos Inicializada (Singleton)');
      DatabaseService.instance = this;
    }
    return DatabaseService.instance;
  }

  async query(text, params) {
    try {
      const start = Date.now();
      const res = await this.pool.query(text, params);
      const duration = Date.now() - start;
      return res;
    } catch (error) {
      console.error('Error ejecutando query', error);
      throw error;
    }
  }
}

const dbInstance = new DatabaseService();
// Se cngela el objeto para evitar modificaciones (Principio de Inmutabilidad)
Object.freeze(dbInstance);

module.exports = dbInstance;