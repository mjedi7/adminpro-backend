const { response } = require('express');

// requerido para desencryptar 
const bcrypt = require('bcryptjs');
const { generarJWT } = require('../helpers/jwt.helper.js');

const login = async( req, res = response ) => {

    // Extraer email y password del body
    const { email, password } = req.body;

    const Usuario = require('../models/usuarios.model.js')
    
    try {

        // Verificar email
        const usuarioDB = await Usuario.findOne({ email });

        if( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                // No dar pistas de error por seguridad
                // msg: 'Email no encontrado'
                msg: 'Error Login'                
            });
        }

        // Verificar Contraseña

        // Metodo "compareSync" para compara contraseña con la contraseña de la base de datos.
        // True sin concuerdan, false si no.
        const validPassword = bcrypt.compareSync( password, usuarioDB.password );

        // Si password es invalido
        if ( !validPassword ) {
            return res.status(400).json({
                ok: false,
                // No dar pistas de error por seguridad
                // msg: 'Contraseña no valida'
                msg: 'Error Login'
            });
        }

        // Generar un token JWT
        const token = await generarJWT( usuarioDB.id );

        res.json({
            ok: true,
            token
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Contacte al Administrador'
        });
    }
}

module.exports = {
    login
}