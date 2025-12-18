const Resource = require("../models/resource.model");

/* =======================
   PÚBLICO
======================= */
exports.listActive = async (req, res) => {
  res.json(await Resource.getActive());
};

/* =======================
   ADMIN
======================= */
exports.listAll = async (req, res) => {
  res.json(await Resource.getAll());
};

exports.create = async (req, res) => {
  const { name, type, description } = req.body;

  const resource = await Resource.create([
    name,
    type,
    description
  ]);

  res.status(201).json(resource);
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, type, description } = req.body;

  const resource = await Resource.update(id, [
    name,
    type,
    description
  ]);

  if (!resource) {
    return res.status(404).json({ message: "Recurso no encontrado" });
  }

  res.json(resource);
};

/* =======================
   DESACTIVAR
======================= */
exports.disable = async (req, res) => {
  const { id } = req.params;

  const resource = await Resource.disable(id);

  if (!resource) {
    return res.status(404).json({ message: "Recurso no encontrado" });
  }

  res.json({
    message: "Recurso desactivado",
    resource
  });
};

/* =======================
   ACTIVAR
======================= */
exports.activate = async (req, res) => {
  const { id } = req.params;

  const resource = await Resource.activate(id);

  if (!resource) {
    return res.status(404).json({ message: "Recurso no encontrado" });
  }

  res.json({
    message: "Recurso activado",
    resource
  });
};

/* =======================
   TOGGLE (RECOMENDADO)
======================= */
exports.toggle = async (req, res) => {
  const { id } = req.params;

  const resource = await Resource.toggle(id);

  if (!resource) {
    return res.status(404).json({ message: "Recurso no encontrado" });
  }

  res.json(resource);
};
