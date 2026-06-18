const express = require('express');
const cors = require('cors');
const vinhoRoutes = require('./routes/vinhoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/vinhos', vinhoRoutes);

app.listen(PORT, () => {
  console.log(`Servidor a rodar na porta ${PORT}`);
});

module.exports = app;