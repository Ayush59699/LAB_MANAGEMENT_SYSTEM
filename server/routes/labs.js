const express = require('express');
const router = express.Router();
const labController = require('../controllers/labController');
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');

router.get('/', auth, labController.getAllLabs);
router.get('/:id', auth, labController.getLabById);

router.post('/', auth, roles(['admin']), labController.createLab);
router.put('/:id', auth, roles(['admin']), labController.updateLab);

module.exports = router;
