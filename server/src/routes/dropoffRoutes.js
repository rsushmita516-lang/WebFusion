const express = require('express');
const DropoffPoint = require('../models/DropoffPoint');
const seedDropoffPoints = require('../data/seedData');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { wasteType, search } = req.query;
    const query = {};

    if (wasteType) {
      query.acceptedWasteTypes = wasteType;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
      ];
    }

    const dropoffPoints = await DropoffPoint.find(query).sort({ city: 1, name: 1 });
    res.json({ count: dropoffPoints.length, data: dropoffPoints });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch drop-off points.' });
  }
});

router.post('/seed', async (_req, res) => {
  try {
    await DropoffPoint.deleteMany({});
    const inserted = await DropoffPoint.insertMany(seedDropoffPoints);
    res.status(201).json({ message: 'Seed data inserted.', count: inserted.length });
  } catch (error) {
    res.status(500).json({ message: 'Failed to seed drop-off points.' });
  }
});

module.exports = router;
