const Joi = require('joi');

const schemaPostUsuario = Joi.object({
    quantidade: Joi.number(),
    usuarios: Joi.array().items({
        nome: Joi.string(),
        email: Joi.string().email(),
        password: Joi.string(),
        administrador: Joi.string(),
        _id: Joi.string()
    })
})

export default schemaPostUsuario;