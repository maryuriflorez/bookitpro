console.log("✅ auth.js cargado");

const API = "/api";
const token = localStorage.getItem("token");

/* =======================
   PROTECCIÓN DE VISTAS
======================= */
if (!token && !location.pathname.includes("login")) {
  window.location.href = "login.html";
}

/* =======================
   HEADERS AUTH
======================= */
function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };
}

/* =======================
   LOGOUT GLOBAL
======================= */
function logout() {
  localStorage.removeItem("token");
  window.location.href = "/index.html"; // vista pública
}
