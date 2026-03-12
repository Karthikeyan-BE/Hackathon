const express = require('express');
const router = express.Router();
const { getPatients, addPatient, updatePatient, deletePatient } = require('../controllers/patientController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // Protect all routes in this file

router.route('/')
    .get(getPatients)
    .post(addPatient);

router.route('/:id')
    .put(updatePatient)
    .delete(deletePatient);

module.exports = router;
