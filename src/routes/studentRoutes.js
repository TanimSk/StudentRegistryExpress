const express = require('express');
const { renderStudentForm, submitStudent, deleteStudent } = require('../controllers/studentController');

const router = express.Router();

router.get('/', renderStudentForm);
router.post('/', submitStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
