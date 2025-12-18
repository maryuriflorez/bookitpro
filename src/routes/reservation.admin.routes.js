const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/reservation.admin.controller");

router.get("/", auth, controller.all);
router.get("/pending", auth, controller.pending);
router.post("/:id/approve", auth, controller.approve);
router.post("/:id/reject", auth, controller.reject);

module.exports = router;
