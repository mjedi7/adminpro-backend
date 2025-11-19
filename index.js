require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { dbConnection } = require('./database/config.js');
const Usuario = require('./models/usuarios.model.js');

// Usuario   : oscarsalinasmora_db_user
// Contraseña: kr6T5DHJSl2HsRkH

// Funciones que se ejecutan antes 
// Crear el servidor de express
    const app = express();

// Configurar Cors
    app.use( cors() );

// Lectura y parseo del body (antes de las Rutas)
    app.use( express.json() );

// Conección a la Base de Datos
    dbConnection();

    console.log( process.env )

// Rutas
// 
app.use( '/api/usuarios', require('./routes/usuarios.route.js') );
app.use( '/api/login', require('./routes/auth.route.js') );

// Iniciar App servidor
app.listen( 3000, () => {
    console.log('Servidor corriendo en puerto ' + 3000 );
});