// 1. Importar las dependencias
const express = require('express');
const cors = require('cors');
const pool = require('./db.js'); // Importa la conexión a la BD

// 2. Crear la instancia de la aplicación
const app = express();
const port = 3000;

// 3. Configurar Middlewares
app.use(cors());
app.use(express.json());

// 4. Ruta raíz de prueba
app.get('/', (req, res) => {
  res.send('¡Hola! El servidor Express está funcionando correctamente. ✅');
});

// --- (RUTAS CRUD PARA USUARIOS) ---

// 5. (Create) - POST /usuarios - Registrar un nuevo usuario
app.post('/usuarios', async (req, res) => {
  try {
    const { nombre, correo, contraseña } = req.body;
    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({ error: 'Faltan datos (nombre, correo o contraseña)' });
    }
    const query = 'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING *';
    const values = [nombre, correo, contraseña];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error al registrar usuario:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// 6. (Read) - GET /usuarios - Listar todos los usuarios
app.get('/usuarios', async (req, res) => {
  try {
    const query = 'SELECT * FROM usuarios ORDER BY id ASC';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error('Error al listar usuarios:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});


// --------------------------------------------------
// --- ¡NUEVO CÓDIGO AÑADIDO DESDE AQUÍ! ---
// --------------------------------------------------

// 8. (Update) - PUT /usuarios/:id - Actualizar un usuario
app.put('/usuarios/:id', async (req, res) => {
  try {
    // Obtenemos el ID de los parámetros de la URL
    const { id } = req.params; 
    
    // Obtenemos los datos actualizados del body
    const { nombre, correo, contraseña } = req.body;

    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({ error: 'Faltan datos (nombre, correo o contraseña)' });
    }

    const query = 'UPDATE usuarios SET nombre = $1, correo = $2, contraseña = $3 WHERE id = $4 RETURNING *';
    const values = [nombre, correo, contraseña, id];
    
    const result = await pool.query(query, values);

    // Si la consulta no devuelve nada, significa que el ID no existe
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json(result.rows[0]); // Devuelve el usuario actualizado

  } catch (err) {
    console.error('Error al actualizar usuario:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// 9. (Delete) - DELETE /usuarios/:id - Eliminar un usuario
app.delete('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const query = 'DELETE FROM usuarios WHERE id = $1 RETURNING *';
    const values = [id];

    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // Devuelve un mensaje de éxito junto con los datos del usuario eliminado
    res.json({ message: 'Usuario eliminado exitosamente', usuario_eliminado: result.rows[0] });

  } catch (err) {
    console.error('Error al eliminar usuario:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});


// 7. Iniciar el servidor (Movido al final)
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});