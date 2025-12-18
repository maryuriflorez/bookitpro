const db = require("../config/db");

exports.csv = async (req, res) => {
  const r = await db.query("SELECT * FROM reservations");
  let csv = "id,requester,status,requested_at\n";
  r.rows.forEach(x =>
    csv += `${x.id},${x.requester},${x.status},${x.requested_at}\n`
  );
  res.header("Content-Type", "text/csv");
  res.attachment("reservas.csv");
  res.send(csv);
};
