import pool from '../config/db';

export async function getAllProjects() {
  const res = await pool.query('SELECT * FROM projects');
  return res.rows;
}
