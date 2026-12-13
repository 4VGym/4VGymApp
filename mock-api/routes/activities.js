const express = require('express');
const router = express.Router();
const actividades = require('../mock-data/activities.json');
const tiposActividad = require('../mock-data/activity-types.json');
const monitores = require('../mock-data/monitors.json');

function construirActividad(id, actividadNueva) {
  return {
    id,
    activity_type: tiposActividad.find((t) => t.id === actividadNueva.activity_type_id),
    monitors: monitores.filter((m) => actividadNueva.monitors_id.includes(m.id)),
    date_start: actividadNueva.date_start,
    date_end: actividadNueva.date_end,
  };
}

function validarActividad(actividadNueva) {
  if (!actividadNueva.activity_type_id) {
    return { code: 31, description: 'The activity type is mandatory' };
  }
  if (!tiposActividad.some((t) => t.id === actividadNueva.activity_type_id)) {
    return { code: 32, description: 'The activity type does not exist' };
  }
  if (!Array.isArray(actividadNueva.monitors_id) || actividadNueva.monitors_id.length === 0) {
    return { code: 33, description: 'The monitors are mandatory' };
  }
  if (!actividadNueva.monitors_id.every((id) => monitores.some((m) => m.id === id))) {
    return { code: 34, description: 'Some monitor does not exist' };
  }
  if (!actividadNueva.date_start || !actividadNueva.date_end) {
    return { code: 35, description: 'The start and end dates are mandatory' };
  }
  const inicio = new Date(actividadNueva.date_start);
  const fin = new Date(actividadNueva.date_end);
  if (isNaN(inicio) || isNaN(fin)) {
    return { code: 37, description: 'The dates must be valid date-times' };
  }
  if (fin <= inicio) {
    return { code: 36, description: 'The end date must be after the start date' };
  }
  return null;
}

router.get('/', (req, res) => {
  const fecha = req.query.date;
  if (!fecha) {
    return res.json(actividades);
  }

  const partes = /^(\d{2})-(\d{2})-(\d{4})$/.exec(fecha);
  if (!partes) {
    return res.status(400).json({ code: 30, description: 'The date format must be dd-MM-yyyy' });
  }

  const [, dia, mes, anio] = partes;
  const diaIso = `${anio}-${mes}-${dia}`;
  res.json(actividades.filter((a) => a.date_start.startsWith(diaIso)));
});

router.post('/', (req, res) => {
  const error = validarActividad(req.body);
  if (error) {
    return res.status(400).json(error);
  }

  const nuevoId = Math.max(0, ...actividades.map((a) => a.id)) + 1;
  console.log('Nueva actividad recogida (no se guarda):', req.body);
  res.json(construirActividad(nuevoId, req.body));
});

router.put('/:activityId', (req, res) => {
  const id = Number(req.params.activityId);
  if (!actividades.some((a) => a.id === id)) {
    return res.status(404).json({ code: 41, description: 'Activity not found' });
  }

  const error = validarActividad(req.body);
  if (error) {
    return res.status(400).json(error);
  }

  console.log('Actividad modificada (no se guarda):', req.body);
  res.json(construirActividad(id, req.body));
});

router.delete('/:activityId', (req, res) => {
  const id = Number(req.params.activityId);
  if (!actividades.some((a) => a.id === id)) {
    return res.status(404).json({ code: 41, description: 'Activity not found' });
  }

  console.log('Actividad borrada (no se guarda):', id);
  res.status(200).send();
});

module.exports = router;
