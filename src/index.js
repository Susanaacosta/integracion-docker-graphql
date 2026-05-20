global.crypto = require('crypto');
const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const mongoose = require('mongoose');
require('dotenv').config();

const { typeDefs, resolvers } = require('./schema');

async function startServer() {
  const app = express();

  
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });

 
  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/mi_proyecto';
  
  await mongoose.connect(mongoURI)
    .then(() => console.log('>>> Conexión exitosa a MongoDB <<<'))
    .catch(err => console.error('Error al conectar a MongoDB:', err));

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer();