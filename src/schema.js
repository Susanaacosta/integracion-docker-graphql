const { gql } = require('apollo-server-express');
const Item = require('./models/Item');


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


const resolvers = {
  Query: {
    getItems: async () => {
    
      return await Item.find();
    }
  },
  Mutation: {
    createItem: async (_, { name, quantity, description }) => {
    
      const newItem = new Item({ name, quantity, description });
      return await newItem.save();
    }
  }
};

module.exports = { typeDefs, resolvers };