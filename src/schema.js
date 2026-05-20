const { gql } = require('apollo-server-express');
const Item = require('./models/Item');

// typeDefs: Definen la estructura de los datos y las operaciones disponibles
const typeDefs = gql`
  type Item {
    id: ID!
    name: String!
    quantity: Int!
    description: String
  }

  type Query {
    getItems: [Item]
  }

  type Mutation {
    createItem(name: String!, quantity: Int!, description: String): Item
  }
`;

// resolvers: Contienen la lógica que ejecuta cada Query o Mutation interactuando con la BD
const resolvers = {
  Query: {
    getItems: async () => {
      // Retorna todos los documentos de la colección de MongoDB
      return await Item.find();
    }
  },
  Mutation: {
    createItem: async (_, { name, quantity, description }) => {
      // Crea un nuevo documento y lo persiste en la base de datos
      const newItem = new Item({ name, quantity, description });
      return await newItem.save();
    }
  }
};

module.exports = { typeDefs, resolvers };