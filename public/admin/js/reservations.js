document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ reservations.js cargado");

  const table = document.getElementById("reservationsTable");
  if (!table) return;

  fetch("/api/admin/reservations/pending", {
    headers: authHeaders()
  })
    .then(res => {
      if (!res.ok) throw new Error("Error cargando reservas");
      return res.json();
    })
    .then(data => {
      table.innerHTML = "";

      if (!data.length) {
        table.innerHTML = `
          <tr>
            <td colspan="6" class="text-center text-muted">
              No hay reservas pendientes
            </td>
          </tr>`;
        return;
      }

      data.forEach(r => {
        table.innerHTML += `
          <tr>
            <td class="fw-semibold">Recurso #${r.resource_id}</td>

            <td>${escapeHtml(r.requester)}</td>

            <td>${formatDate(r.start_time)}</td>

            <td>${formatDate(r.end_time)}</td>

            <td>
              <span class="badge bg-warning text-dark">
                ${r.status}
              </span>
            </td>

            <td>
              <button class="btn btn-sm btn-success me-1"
                onclick="approveReservation(${r.id})">
                Aprobar
              </button>

              <button class="btn btn-sm btn-danger"
                onclick="rejectReservation(${r.id})">
                Rechazar
              </button>
            </td>
          </tr>
        `;
      });
    })
    .catch(err => {
      console.error(err);
      table.innerHTML = `
        <tr>
          <td colspan="6" class="text-danger text-center">
            Error cargando reservas
          </td>
        </tr>`;
    });
});

/* =======================
   ACCIONES
======================= */
function approveReservation(id) {
  fetch(`/api/admin/reservations/${id}/approve`, {
    method: "POST",
    headers: authHeaders()
  })
    .then(async res => {
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "No se pudo aprobar");
      }
      location.reload();
    })
    .catch(err => {
      alert(err.message);
    });
}

function rejectReservation(id) {
  fetch(`/api/admin/reservations/${id}/reject`, {
    method: "POST",
    headers: authHeaders()
  })
    .then(res => {
      if (!res.ok) throw new Error("No se pudo rechazar");
      location.reload();
    })
    .catch(err => alert(err.message));
}

/* =======================
   UTILIDADES
======================= */
function formatDate(dateStr) {
  if (!dateStr) return "-";

  const d = new Date(dateStr);
  if (isNaN(d)) return "Fecha inválida";

  return d.toLocaleString("es-CO", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
