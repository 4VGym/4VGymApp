const express = require('express');
const router = express.Router();
const tiposActividad = require('../mock-data/activity-types.json');

router.get('/', (req, res) => {
  res.json(tiposActividad);
});

module.exports = router;
