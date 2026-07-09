const { initDb, getPool } = require('../config/db');
const { addStudent } = require('../models/studentModel');

const students = [
  {
    name: 'Ayesha Rahman',
    class_roll: 101,
    dept_name: 'Computer Science',
    year: 2,
    semester: 1,
    address: 'Dhaka'
  },
  {
    name: 'Tanvir Hasan',
    class_roll: 102,
    dept_name: 'Electrical Engineering',
    year: 3,
    semester: 2,
    address: 'Chattogram'
  },
  {
    name: 'Nusrat Jahan',
    class_roll: 103,
    dept_name: 'Business Administration',
    year: 1,
    semester: 1,
    address: 'Sylhet'
  },
  {
    name: 'Farhan Ahmed',
    class_roll: 104,
    dept_name: 'Civil Engineering',
    year: 4,
    semester: 2,
    address: 'Rajshahi'
  }
];

async function studentExists(pool, student) {
  const [rows] = await pool.execute(
    'SELECT id FROM students WHERE class_roll = ? AND name = ? LIMIT 1',
    [student.class_roll, student.name]
  );

  return rows.length > 0;
}

async function seedStudents() {
  await initDb();
  const pool = getPool();
  let insertedCount = 0;

  for (const student of students) {
    const exists = await studentExists(pool, student);

    if (!exists) {
      await addStudent(student);
      insertedCount += 1;
    }
  }

  console.log(`Seed complete. Inserted ${insertedCount} student record(s).`);
  await pool.end();
}

seedStudents().catch(async (error) => {
  console.error('Failed to seed students', error);

  try {
    await getPool().end();
  } catch (_poolError) {
    // The pool may not exist if initialization failed.
  }

  process.exit(1);
});
