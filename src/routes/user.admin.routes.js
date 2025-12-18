const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const controller = require("../controllers/user.admin.controller");

router.get("/", auth, controller.list);
router.post("/", auth, controller.create);

module.exports = router;
