let dashboardInitialized = false;

document.addEventListener("DOMContentLoaded", () => {
  if (dashboardInitialized) return;
  dashboardInitialized = true;

  /* =======================
     MÉTRICAS
  ======================= */
  fetch("/api/admin/dashboard", { headers: authHeaders() })
    .then(res => res.json())
    .then(d => {
      setText("m_resources", d.resources);
      setText("m_total", d.total);
      setText("m_pending", d.pending);
      setText("m_approved", d.approved);
    });

  /* =======================
     CALENDARIO CON HORAS
  ======================= */
  const calendarEl = document.getElementById("calendar");
  if (!calendarEl) return;

  calendarEl.innerHTML = "";

  const calendar = new FullCalendar.Calendar(calendarEl, {
    locale: "es",
    height: 520,

    // 👉 Vista semanal por defecto (mejor para horas)
    initialView: "timeGridWeek",

    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "dayGridMonth,timeGridWeek"
    },

    slotMinTime: "06:00:00",
    slotMaxTime: "22:00:00",
    nowIndicator: true,

    eventTimeFormat: {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    },

    events: async () => {
      const res = await fetch("/api/admin/reservations", {
        headers: authHeaders()
      });
      if (!res.ok) return [];

      const data = await res.json();

      return data
        // ❌ ignoramos rechazadas
        .filter(r => r.status !== "REJECTED")
        .map(r => ({
          title:
            r.status === "APPROVED"
              ? `Recurso #${r.resource_id}`
              : `Recurso #${r.resource_id} (Pendiente)`,

          start: r.start_time,
          end: r.end_time,

          backgroundColor:
            r.status === "APPROVED" ? "#198754" : "#ffc107",
          borderColor:
            r.status === "APPROVED" ? "#146c43" : "#d39e00",
          textColor:
            r.status === "APPROVED" ? "#fff" : "#000",

          extendedProps: {
            resource: r.resource_id,
            requester: r.requester,
            status: r.status
          }
        }));
    },

    eventDidMount: info => {
      const { resource, requester, status } = info.event.extendedProps;

      const start = formatHour(info.event.start);
      const end = formatHour(info.event.end);

      info.el.title =
        `Recurso: #${resource}\n` +
        `Solicitante: ${requester}\n` +
        `Horario: ${start} – ${end}\n` +
        `Estado: ${status === "APPROVED" ? "Ocupado" : "Pendiente"}`;
    }
  });

  calendar.render();
});

/* =======================
   UTILIDADES
======================= */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerText = value ?? 0;
}

function formatHour(date) {
  if (!date) return "-";
  return date.toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}
