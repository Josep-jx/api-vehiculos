const router = require('express').Router();
const Vehiculo = require('../models/vehiculo');

router.get('/', async (req, res) => {
  res.json(await Vehiculo.findAll());
});

router.post('/', async (req, res) => {
  res.status(201).json(await Vehiculo.create(req.body));
});

router.put('/:id', async (req, res) => {
  const v = await Vehiculo.findByPk(req.params.id);
  if (!v) return res.status(404).json({ mensaje: 'Vehículo no encontrado' });
  res.json(await v.update(req.body));
});

router.delete('/:id', async (req, res) => {
  const v = await Vehiculo.findByPk(req.params.id);
  if (!v) return res.status(404).json({ mensaje: 'Vehículo no encontrado' });
  await v.destroy();
  res.json({ mensaje: 'Eliminado' });
});

module.exports = router;