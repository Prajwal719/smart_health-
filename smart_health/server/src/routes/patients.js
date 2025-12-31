const express = require('express');
const Patient = require('../models/Patient');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const existing = await Patient.findOne({ phone: req.body.phone });
    if (existing) {
      return res.json(existing);
    }
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { phone } = req.query;
    const query = phone ? { phone } : {};
    const patients = await Patient.find(query).sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
