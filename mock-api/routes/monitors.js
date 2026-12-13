const express = require('express');
const router = express.Router();
const monitores = require('../mock-data/monitors.json');

function aMonitor(id, { name, email, phone, photo }) {
  return { id, name, email, phone, photo };
}

function validarMonitor(monitor) {
  if (!monitor.name) {
    return { code: 21, description: 'The name is mandatory' };
  }
  return null;
}

router.get('/', (req, res) => {
  res.json(monitores);
});

router.post('/', (req, res) => {
  const error = validarMonitor(req.body);
  if (error) {
    return res.status(400).json(error);
  }

  const nuevoId = Math.max(...monitores.map((m) => m.id)) + 1;
  console.log('Nuevo monitor recogido (no se guarda):', req.body);
  res.json(aMonitor(nuevoId, req.body));
});

router.put('/:monitorId', (req, res) => {
  const id = Number(req.params.monitorId);
  const monitor = monitores.find((m) => m.id === id);
  if (!monitor) {
    return res.status(404).json({ code: 40, description: 'Monitor not found' });
  }

  const error = validarMonitor(req.body);
  if (error) {
    return res.status(400).json(error);
  }

  console.log('Monitor modificado (no se guarda):', req.body);
  res.json(aMonitor(id, { ...monitor, ...req.body }));
});

router.delete('/:monitorId', (req, res) => {
  const id = Number(req.params.monitorId);
  const monitor = monitores.find((m) => m.id === id);
  if (!monitor) {
    return res.status(404).json({ code: 40, description: 'Monitor not found' });
  }

  console.log('Monitor borrado (no se guarda):', id);
  res.status(200).send();
});

module.exports = router;
