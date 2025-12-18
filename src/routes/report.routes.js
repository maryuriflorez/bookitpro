const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/report.controller");

router.get("/reservations/csv", auth, controller.csv);

module.exports = router;
