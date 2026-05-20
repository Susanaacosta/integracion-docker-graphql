const mongoose = require('mongoose');

// Definimos el esquema de los elementos que guardaremos en la base de datos
const ItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  description: String
});

// Exportamos el modelo para usarlo en los resolvers de GraphQL
module.exports = mongoose.model('Item', ItemSchema);