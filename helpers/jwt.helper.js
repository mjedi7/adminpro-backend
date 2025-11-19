// npm i jsonwebtoken
const jwt = require('jsonwebtoken')

// Solo necesitamos uid
const generarJWT = ( uid ) => {

    return new Promise( (resolve, reject ) => {

        const payload = {
            uid,
        };

        // firmar el payload y env.JWT_SECRET
        jwt.sign( payload, process.env.JWT_SECRET, {
            // Tiempo de expiracion
            expiresIn: '12h'

            // Callback, retorna error, si existe,
        }, ( err, token ) =>  {
    
            if ( err ){
                console.log( err );
                reject( 'No se pudo generar el JWT' );
            
            // Si no hay error, regresar token    
            } else {
                resolve( token );
            }
        });
    });
}

module.exports = {
    generarJWT,
}