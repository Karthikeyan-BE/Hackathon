const express = require('express');
const router = express.Router();
const { getPatientLogs, addLog } = require('../controllers/nutrientController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/:patientId', getPatientLogs);
router.post('/', addLog);

module.exports = router;
