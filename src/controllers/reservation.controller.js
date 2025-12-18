const { v4: uuid } = require("uuid");
const R = require("../models/reservation.model");

exports.create = async (req, res) => {
  const r = await R.create([
    req.body.resource_id,
    req.body.requester,
    req.body.start_time,
    req.body.end_time,
    uuid()
  ]);
  res.json({
    confirmation_code: r.confirmation_code,
    status: r.status,
    requested_at: r.requested_at
  });
};
