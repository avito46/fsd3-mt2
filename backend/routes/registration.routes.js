const express = require('express');
const router = express.Router();
const {
  registerStudent,
  getRegistrations,
} = require('../controllers/registration.controller');

router.post('/', registerStudent);
router.get('/', getRegistrations);

module.exports = router;