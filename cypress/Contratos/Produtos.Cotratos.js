const Joi = require('joi');

const schemaPostProduto = Joi.object({
    produtos: Joi.array().items({
        nome: Joi.string(),
        preco: Joi.number(),
        descricao: Joi.string(),
        quantidade: Joi.number(),
        _id: Joi.string()
    }),
    quantidade: Joi.number()
})

export default schemaPostProduto;