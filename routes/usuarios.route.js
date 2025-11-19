/*
Ruta: /api/usuario
*/

const { Router } = require('express');
const { getUsuarios, crearUsuario, actualizarUsuario, borrarUsuario } = require('../controllers/usuarios.controller.js');

// Importar check de express-validator
// npm install express
// npm install express-validator

const { check } = require('express-validator')

// Importar validarCampos
const { validarCampos } = require('../middlewares/validar-campos.middleware.js');
const { validarJWT } = require('../middlewares/validar-jwt.middleware.js');

const router = Router();


router.get( '/', validarJWT, getUsuarios );

    router.post( '/', 

        // Middlewares (check)
        // .notEmpty(), .isEmail(), .not().isEmpty(), .optional(), .exists(), .isArray(), .isObject(),
        // .isString(), .isBoolean(), .isDate(), .isDate(), .isJWT(), isLowercase(), isNumeric(), isTime()
        [
    
            // No tiene que estar vacio
            check('nombre','El nombre es obligatorio').not().isEmpty(),
            check('password','La contraseña es obligatoria').not().isEmpty(),

            // Tiene que ser email
            check('email','El Email es obligatorio').isEmail(),
            validarCampos
            
    ],
        crearUsuario 
    );

    router.put( '/:id',
        [
            
            check('nombre','El nombre es obligatorio').not().isEmpty(),
            check('email','El Email es obligatorio').isEmail(),
            check('role','El role es obligatorio').not().isEmpty(),
            validarCampos

        ],
        actualizarUsuario
    );

    router.delete( '/:id',
      borrarUsuario
    );    

    module.exports = router;