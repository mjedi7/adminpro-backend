// importar response para definir tipo, status, json
const { response } = require('express');
const Usuario = require('../models/usuarios.model.js');

// npm i bcryptjs
const bcrypt = require('bcryptjs');

// express-validator para express, permite hacer validaciones semi-acutomaticas

// El resultado de la evaluacion
const { validationResult } = require('express-validator');

const usuariosModel = require('../models/usuarios.model.js');

const getUsuarios = async( req, res ) => {
    
    const usuarios = await Usuario.find({}, 'nombre email role google');

    res.json({
        // res.status(400).json({        
        ok: true,
        // usuarios: []
        // msg: 'Get Usuarios'
        usuarios
        // uid: req.uid
    });
}

const crearUsuario = async( req, res ) => {

    // console.log( req.body );
    const { email, password } = req.body;

    try {

        // Tomamos objeto Usuario, promesa
    const existeEmail = await Usuario.findOne({ email });

    // Si existe es true
    if ( existeEmail ){
        return res.status(400).json({
            ok: false,
            msg: 'El correo ya esta registrado'
        });
    }
        
    //instancia de Usuario
    const usuario = new Usuario( req.body );

//    if (!usuario.role) {
//        usuario.role = 'USER_ROLE';
//    }

    // Encriptar contraseña
    // Un "salt" en bcrypt es una cadena de datos aleatoria que se genera y
    // se añade a una contraseña antes de que se procese para crear un hash. 
    // Este proceso, llamado "salting", asegura que incluso si dos usuarios tienen la misma contraseña, 
    // sus hashes resultantes serán diferentes, lo que protege contra ataques de tablas de consulta 
    // (o tablas arco iris) y simplifica los ataques de fuerza bruta. 
    // El salt se almacena junto con el hash de la contraseña en la base de datos.

    // genSaltSync() genera datos de manera aleatoria
    const salt = bcrypt.genSaltSync();

    // Se aplica el algoritmo bcrypt y el salt es combinado con la contraseña
    usuario.password = bcrypt.hashSync( password, salt );

    //grabar base de datos (promesa)
    await usuario.save();

    // res.json solo se responde usa sola vez en el bloque de codigo
    res.json({
        // res.status(400).json({        
        ok: true,
        usuario
    });        

    // Si hay un error
    } catch (error){
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error inesperado, revisar LOGs'
        });
    }
}

const actualizarUsuario = async( req, res = response ) => {

    const uid = req.params.id;

    try {

        //Buscarlo por id
        const usuarioDB = await Usuario.findById( uid );

        if ( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario con ese ID'
            });
        }

        // const campos = req.body;

        // Actualizaciones
        const { password, google, email, ...campos } = req.body;

        if ( usuarioDB.email !== email ) {

            const existeEmail = await Usuario.findOne({ email });

            if ( existeEmail ) {
                return res.status(400).json({
                    ok: false,
                    msg: 'Ya existe un usuario con ese E-MAIL'
                });
            }
        }

        campos.email = email;
        const usuarioActualizado = await Usuario.findByIdAndUpdate( uid, campos, { new: true } );

//        delete campos.password;
//        delete campos.google;

        res.json({
            ok: true,
            usuario: usuarioActualizado
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Error Inesperado'
        });
    }
}

const borrarUsuario = async( req, res = response ) => {

    const uid = req.params.id;

    try {

        const usuarioDB = await Usuario.findById( uid );

        if ( !usuarioDB ) {
            return res.status(404).json({
                ok: false,
                msg: 'No existe un usuario con ese ID'
            });
        }

        await Usuario.findByIdAndDelete( uid );

        res.json({
            ok:true,
            msg: 'Usuario Eliminado'
        })

        } catch (error) {
            console.log(error);
            res.status(500).json({
                ok: false,
                msg: 'Contacte al Admin'
            });
        }
    }

    // Exportar todas la funciones
module.exports = {
    getUsuarios,
    crearUsuario,
    actualizarUsuario,
    borrarUsuario
}