const API = "https://app.maryuri.win/api";

const resourceCards = document.getElementById("resourceCards");
const resourceSelect = document.getElementById("resourceSelect");
const result = document.getElementById("result");

/* =======================
   CARGAR RECURSOS
======================= */
fetch(`${API}/resources`)
  .then(res => res.json())
  .then(resources => {
    resources.forEach(r => {

      resourceCards.innerHTML += `
        <div class="col-md-6 mb-3">
          <div class="card h-100">
            <div class="card-body">
              <h6 class="fw-semibold mb-1">${r.name}</h6>
              <small class="text-muted">${r.type}</small>
            </div>
          </div>
        </div>
      `;

      resourceSelect.innerHTML += `
        <option value="${r.id}">${r.name}</option>
      `;
    });
  });

/* =======================
   ENVIAR RESERVA
======================= */
document.getElementById("reservationForm").addEventListener("submit", e => {
  e.preventDefault();

  fetch(`${API}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      resource_id: resourceSelect.value,
      requester: document.getElementById("requester").value,
      start_time: document.getElementById("start_time").value,
      end_time: document.getElementById("end_time").value
    })
  })
  .then(res => res.json())
  .then(data => {
    result.classList.remove("d-none");
    result.innerHTML = `
      <strong>Reserva enviada correctamente</strong><br>
      Código: <b>${data.confirmation_code}</b><br>
      Estado: ${data.status}
    `;
    document.getElementById("reservationForm").reset();
  });
});
