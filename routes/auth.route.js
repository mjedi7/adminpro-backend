/*
Ruta: '/api/login'
*/

const { Router } = require('express');
const { check } = require('express-validator')
const { login } = require('../controllers/auth.controller.js');
const { validarCampos } = require('../middlewares/validar-campos.middleware.js');
// const { ExpressValidator } = require('express-validator');

const router = Router();

router.post('/',
    [
        check('email', 'El email es obligatorio ').isEmail(),
        check('password', 'la contraseña es obligatoria').not().isEmpty(),
        validarCampos
    ],
    login
)

module.exports = router;