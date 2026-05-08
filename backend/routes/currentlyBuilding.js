const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const crudFactory = require('../controllers/crudFactory');
const CurrentlyBuilding = require('../models/CurrentlyBuilding');

const { getAll, getOne, create, update, remove } = crudFactory(CurrentlyBuilding, { defaultSort: { order: 1, createdAt: -1 } });

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', protect, create);
router.put('/:id', protect, update);
router.delete('/:id', protect, remove);

module.exports = router;
