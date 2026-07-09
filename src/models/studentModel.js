const { getPool } = require('../config/db');

async function fetchAllStudents() {
  const pool = getPool();
  const [rows] = await pool.query(
    'SELECT id, name, class_roll, dept_name, year, semester, address, created_at FROM students ORDER BY created_at DESC'
  );
  return rows;
}

async function addStudent({ name, class_roll, dept_name, year, semester, address }) {
  const pool = getPool();
  const [result] = await pool.execute(
    'INSERT INTO students (name, class_roll, dept_name, year, semester, address) VALUES (?, ?, ?, ?, ?, ?)',
    [name, class_roll, dept_name, year, semester, address]
  );
  return result.insertId;
}

async function deleteStudent({ id }) {
  const pool = getPool();
  try {
    const [result] = await pool.execute(
      "DELETE FROM students where id = ?",
      [id]
    );
    return true;
  }
  catch (error) {
    console.log(error);
    return false;
  }

}

module.exports = { fetchAllStudents, addStudent, deleteStudent };
