const { response } = require('express');

// El resultado de la evaluacion 
const { validationResult } = require('express-validator');

// next se llama si el middleware pasa, al siguiente paso, middleware o controlador
const validarCampos = (req, res = response, next ) => {

    // Generar errores, arregl ode errores
    const errores = validationResult( req );

    // Si no esta vacio; hay errores
    if ( !errores.isEmpty() ) {
        return res.status(400).json({
            ok: false,
            errors: errores.mapped()
        });

    }

    // Si llego a este punto, puedo llamar next
    next();

}

// Exportar para que sea disponible a lo largo de la aplicacion
module.exports = {
    validarCampos
}
