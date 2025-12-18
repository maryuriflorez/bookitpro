const db = require("../config/db");

exports.create = async (data) =>
  (await db.query(
    `INSERT INTO reservations
     (resource_id, requester, start_time, end_time, confirmation_code)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    data
  )).rows[0];

exports.pending = async () =>
  (await db.query(
    "SELECT * FROM reservations WHERE status='PENDING' ORDER BY requested_at"
  )).rows;

exports.byResource = async (id) =>
  (await db.query(
    "SELECT * FROM reservations WHERE resource_id=$1 ORDER BY start_time",
    [id]
  )).rows;

exports.hasConflict = async (rid, start, end) =>
  (await db.query(
    `SELECT 1 FROM reservations
     WHERE resource_id=$1 AND status='APPROVED'
     AND ($2,$3) OVERLAPS (start_time,end_time)`,
    [rid, start, end]
  )).rowCount > 0;

exports.updateStatus = async (id, status) =>
  (await db.query(
    "UPDATE reservations SET status=$1 WHERE id=$2 RETURNING *",
    [status, id]
  )).rows[0];

exports.findById = async (id) =>
  (await db.query(
    "SELECT * FROM reservations WHERE id=$1",
    [id]
  )).rows[0];

exports.all = async () =>
  (await db.query(
    "SELECT * FROM reservations ORDER BY start_time"
  )).rows;
