# Mi API REST de Usuarios (Node.js + Express + PostgreSQL)

Este es un proyecto de API REST básica para gestionar usuarios.

## 🚀 Requisitos Previos

* Node.js
* PostgreSQL

## 🛠️ Instalación

1.  Clona o descarga este repositorio.
2.  En la terminal, dentro de la carpeta del proyecto, instala las dependencias:
    ```bash
    npm install
    ```

## ⚙️ Configuración

1.  **Base de Datos:**
    Abre tu gestor de PostgreSQL (como pgAdmin) y ejecuta las siguientes consultas SQL:

    ```sql
    -- 1. Crear la base de datos
    CREATE DATABASE usuarios_db;
    ```

    ```sql
    -- 2. Conectarse a usuarios_db y crear la tabla
    CREATE TABLE usuarios (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(50),
      correo VARCHAR(100),
      contraseña VARCHAR(100)
    );
    ```

2.  **Conexión (`db.js`):**
    Edita el archivo `db.js` con tus credenciales de PostgreSQL. Reemplaza `'tu_contraseña_aqui'` con tu contraseña real.

    ```javascript
    // db.js
    const pool = new Pool({
      user: 'postgres',
      host: 'localhost',
      database: 'usuarios_db',
      password: 'tu_contraseña_aqui', // <-- ¡PON TU CONTRASEÑA AQUÍ!
      port: 5432,
    });
    ```

## ▶️ Ejecución

Una vez instalado y configurado, inicia el servidor:

```bash
node server.js