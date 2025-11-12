const express = require('express');
require('dotenv').config();
const cors = require('cors')

const { dbConnection } = require('./database/config.js');

// Usuario   : oscarsalinasmora_db_user
// Contraseña: kr6T5DHJSl2HsRkH

// Crear el servidor de express
    const app = express();

// Configurar Cors
    app.use( cors() );

// Conección a la Base de Datos
dbConnection();

console.log( process.env )

// Rutas
app.get( '/', (req, res) => {
    res.json({
        // res.status(400).json({        
        ok: true,
        msg: 'Hola Mundo'
    });
});

// Iniciar App servidor
app.listen( 3000, () => {
    console.log('Servidor corriendo en puerto ' + 3000 );
});