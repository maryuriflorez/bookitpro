const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/resource.controller");

/* =======================
   PÁGINA PÚBLICA
======================= */
router.get("/", controller.listActive);

/* =======================
   PANEL ADMIN
======================= */
router.get("/admin", auth, controller.listAll);
router.post("/", auth, controller.create);
router.put("/:id", auth, controller.update);

/* DESACTIVAR (delete lógico) */
router.delete("/:id", auth, controller.disable);

/* ACTIVAR */
router.patch("/:id/activate", auth, controller.activate);

/* OPCIONAL: TOGGLE */
router.patch("/:id/toggle", auth, controller.toggle);

module.exports = router;
