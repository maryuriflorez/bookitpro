const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const resourceRoutes = require("./routes/resource.routes");
const reservationRoutes = require("./routes/reservation.routes");
const adminReservationRoutes = require("./routes/reservation.admin.routes");
const reportRoutes = require("./routes/report.routes");

const app = express();
app.use(cors());
app.use(express.json());

const path = require("path");

app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/auth", authRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/admin/reservations", adminReservationRoutes);
app.use("/api/admin/reports", reportRoutes);
app.use("/api/admin/users", require("./routes/user.admin.routes"));

module.exports = app;
