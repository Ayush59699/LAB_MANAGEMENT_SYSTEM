const express = require('express');
const router = express.Router();
const labController = require('../controllers/labController');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');

router.get('/', auth, labController.getAllLabs);
router.put('/:id', auth, roles(['admin']), labController.updateLab);

module.exports = router;
