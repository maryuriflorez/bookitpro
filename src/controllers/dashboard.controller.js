const db = require("../config/db");

exports.dashboard = async (req, res) => {
  const r = await db.query(`
    SELECT
      (SELECT COUNT(*) FROM resources) resources,
      (SELECT COUNT(*) FROM reservations) total,
      (SELECT COUNT(*) FROM reservations WHERE status='PENDING') pending,
      (SELECT COUNT(*) FROM reservations WHERE status='APPROVED') approved
  `);
  res.json(r.rows[0]);
};
