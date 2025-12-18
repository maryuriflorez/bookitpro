const R = require("../models/reservation.model");

exports.pending = async (req, res) =>
  res.json(await R.pending());

exports.approve = async (req, res) => {
  const id = req.params.id;

  // 1️⃣ Obtener la reserva
  const reservation = await R.findById(id);

  if (!reservation) {
    return res.status(404).json({ message: "Reserva no encontrada" });
  }

  // 2️⃣ Validar conflicto
  const conflict = await R.hasConflict(
    reservation.resource_id,
    reservation.start_time,
    reservation.end_time
  );

  if (conflict) {
    return res.status(409).json({
      message: "Conflicto de horario: el recurso ya está reservado en ese rango"
    });
  }

  // 3️⃣ Aprobar
  const approved = await R.updateStatus(id, "APPROVED");
  res.json(approved);
};

exports.reject = async (req, res) => {
  res.json(await R.updateStatus(req.params.id, "REJECTED"));
};

exports.all = async (req, res) => {
  res.json(await R.all());
};
