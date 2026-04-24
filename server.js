const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API do Diário Pet funcionando.' }));

app.use('/api/entries', require('./routes/diaryRoutes'));

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pet_diary';

mongoose.connection.on('connected', () => {
  console.log('Mongoose conectado ao MongoDB.');
});

mongoose.connection.on('error', (err) => {
  console.error('Erro na conexão do Mongoose:', err.message);
});

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Banco de dados conectado com sucesso.');
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar ao banco de dados:', err.message);
    process.exit(1);
  });

