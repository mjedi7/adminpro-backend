//const validarJWT = require('../helpers/jwt.helper.js')
const jwt = require('jsonwebtoken');

const validarJWT = (req , res, next ) => {

        // Leer el token
        const token = req.header('x-token');

        // Si no hay token, se manda response 401
        if ( !token ) {
            return res.status(401).json({
                ok: false,
                msg: 'No hay token en la petición'
            });
        }

        //console.log(token);

    try {

        // Ocupamos el verify de JWT, usa para verificar y decodificar un token JWT 
        // que te llega desde el cliente que no haya sido manipulado
        // devuelve el payload, la información dentro del token
        // Si algo falla lanza un error, 
        // El JWT que quieres verificar (token)
        // y el secretOrPublicKey (JWT_SECRET)
        const { uid } = jwt.verify( token, process.env.JWT_SECRET );

        console.log( uid );
        console.log( token );

        // Token es correcto
        //
        // El uid es el que leyó del Token, solo si es correcto 
        // y paso por el middleware de verificación
        req.uid = uid;

        next();
        
        //console.log( uid );
        
    } catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'Token no valido'
        });
        
    }

}

module.exports = {
    validarJWT
}