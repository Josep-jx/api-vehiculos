const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/vehiculos', require('./routes/vehiculos'));

app.use((err, req, res, next) => {
  const validacion = ['SequelizeValidationError', 'SequelizeUniqueConstraintError'].includes(err.name);
  res.status(validacion ? 400 : 500)
     .json({ mensaje: validacion ? err.errors[0].message : 'Error del servidor' });
});

db.sync().then(() =>
  app.listen(3000, () => console.log('API en http://localhost:3000'))
);