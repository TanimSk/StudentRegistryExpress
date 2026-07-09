const Student = require('../models/studentModel');

function toNumber(value) {
  if (typeof value === 'string') {
    return value.trim() === '' ? null : Number(value);
  }
  return value;
}

async function renderStudentForm(req, res, next) {
  try {
    let students = await Student.fetchAllStudents();

    for (const student of students) {
      student.created_at = new Date(student.created_at).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
    }

    res.render('students/index', {
      title: 'Student registry',
      students,
      form: {}
    });
  } catch (error) {
    next(error);
  }
}

async function submitStudent(req, res, next) {
  try {
    const payload = {
      name: req.body.name?.trim(),
      class_roll: toNumber(req.body.class_roll),
      dept_name: req.body.dept_name?.trim(),
      year: toNumber(req.body.year),
      semester: toNumber(req.body.semester),
      address: req.body.address?.trim()
    };

    const errors = [];

    if (!payload.name) {
      errors.push('Name is required');
    }

    if (!payload.class_roll || Number.isNaN(payload.class_roll) || payload.class_roll < 1) {
      errors.push('Class roll must be a positive number');
    }

    if (!payload.dept_name) {
      errors.push('Department name is required');
    }

    if (!payload.year || Number.isNaN(payload.year) || payload.year < 1 || payload.year > 5) {
      errors.push('Year must be between 1 and 5');
    }

    if (!payload.semester || Number.isNaN(payload.semester) || payload.semester < 1 || payload.semester > 2) {
      errors.push('Semester must be 1 or 2');
    }

    if (!payload.address) {
      errors.push('Address is required');
    }

    if (errors.length > 0) {
      const students = await Student.fetchAllStudents();
      res.status(400).render('students/index', {
        title: 'Student registry',
        students,
        errors,
        form: req.body
      });
      return;
    }

    await Student.addStudent(payload);
    res.redirect('/');

  } catch (error) {
    next(error);
  }
}

async function deleteStudent(req, res, next) {
  const status = await Student.deleteStudent({ id: req.params.id });
  if (status) {
    // repond OK
    res.status(200).json({ message: 'Student deleted successfully' });
  }
  else {
    next(error);
    console.error(`Failed to delete student with id ${req.params.id}`);
  }
}

module.exports = { renderStudentForm, submitStudent, deleteStudent };
