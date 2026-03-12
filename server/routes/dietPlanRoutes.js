const express = require('express');
const router = express.Router();
const { getDietPlans, getPatientDietPlan, saveDietPlan, deleteDietPlan } = require('../controllers/dietPlanController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
    .get(getDietPlans)
    .post(saveDietPlan);

router.get('/patient/:patientId', getPatientDietPlan);
router.delete('/:id', deleteDietPlan);

module.exports = router;
