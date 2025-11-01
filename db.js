// 1. Importar el paquete pg
const { Pool } = require('pg');

// 2. Configurar los datos de conexión
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'usuarios_db',
 password: 'tu_contraseña_aqui',
  port: 5432,
});

// 3. Exportar el pool para que otros archivos puedan usarlo
module.exports = pool;