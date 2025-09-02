const express = require('express');
const router = express.Router();
const student = require('../controllers/studentController');

router.post('/add_student_data', student.add_student_data);
router.get('/student_list', student.student_list);
router.post('/student_list_byID', student.student_list_byID);
router.post('/student_update', student.student_update);
router.post('/student_delete', student.student_delete);

module.exports = router;