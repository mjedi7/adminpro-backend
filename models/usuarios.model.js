const { Schema, model } = require('mongoose');
const { object } = require('webidl-conversions');

const UsuarioSchema = Schema ({

    // Definimos modelo de Usuario    
    nombre: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    img: {
        type: String,
    },
    role: {
        type: String,
        required: true,
        default: 'USER_ROLE'
    },
    google: {
        type: Boolean,
        default: false
    },

});

// Cuando Node.js hace JSON.stringify(usuario), 
// automáticamente llama al método toJSON() si existe.
// Al sobreescribirlo, le estamos diciendo: “Cuando alguien intente convertir este usuario a JSON 
// (por ejemplo, al hacer res.json(usuario)), nunca incluyas el campo password.”

// Sobreescribir metodo
UsuarioSchema.method('toJSON', function(){

    // Quitamos version, id y password
    const {__v, _id, password, ...object } = this.toObject();

    // Definir "uid" en vez de "_id"
    object.uid = _id;

    // Rgresamos objeto con el uid en el objeto. (object.uid)
    return object;
});

// Exponer modelos "Usuario + s"
module.exports = model( 'Usuario', UsuarioSchema );