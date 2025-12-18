const db = require("../config/db");

exports.list = async () =>
  (await db.query(
    "SELECT id, email, role FROM users ORDER BY id"
  )).rows;

exports.create = async (data) =>
  (await db.query(
    `INSERT INTO users (email, password, role)
     VALUES ($1, $2, $3)
     RETURNING id, email, role`,
    data
  )).rows[0];

exports.findByEmail = async (email) =>
  (await db.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  )).rows[0];
