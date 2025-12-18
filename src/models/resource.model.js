const db = require("../config/db");

/* =======================
   READ
======================= */
exports.getActive = async () =>
  (await db.query(
    "SELECT * FROM resources WHERE active = true ORDER BY id"
  )).rows;

exports.getAll = async () =>
  (await db.query(
    "SELECT * FROM resources ORDER BY id"
  )).rows;

/* =======================
   CREATE
======================= */
exports.create = async (data) =>
  (await db.query(
    `INSERT INTO resources(name, type, description)
     VALUES ($1, $2, $3)
     RETURNING *`,
    data
  )).rows[0];

/* =======================
   UPDATE
======================= */
exports.update = async (id, data) =>
  (await db.query(
    `UPDATE resources
     SET name = $1,
         type = $2,
         description = $3
     WHERE id = $4
     RETURNING *`,
    [...data, id]
  )).rows[0];

/* =======================
   DESACTIVAR
======================= */
exports.disable = async (id) =>
  (await db.query(
    `UPDATE resources
     SET active = false
     WHERE id = $1
     RETURNING *`,
    [id]
  )).rows[0];

/* =======================
   ACTIVAR
======================= */
exports.activate = async (id) =>
  (await db.query(
    `UPDATE resources
     SET active = true
     WHERE id = $1
     RETURNING *`,
    [id]
  )).rows[0];

/* =======================
   TOGGLE (PRO)
======================= */
exports.toggle = async (id) =>
  (await db.query(
    `UPDATE resources
     SET active = NOT active
     WHERE id = $1
     RETURNING *`,
    [id]
  )).rows[0];
