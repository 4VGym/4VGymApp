const express = require('express');
const cors = require('cors');
const app = express();
const PUERTO = 3000;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

app.use('/activity-types', require('./routes/activity-types'));
app.use('/monitors', require('./routes/monitors'));
app.use('/activities', require('./routes/activities'));

app.get('/', (req, res) => {
  res.send('Mock API de 4V GYM corriendo');
});

app.listen(PUERTO, () => {
  console.log(`Mock API levantada en http://localhost:${PUERTO}`);
});
