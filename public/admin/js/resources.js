document.addEventListener("DOMContentLoaded", () => {
  const table = document.getElementById("resourcesTable");
  const form = document.getElementById("resourceForm");

  const inputName = document.getElementById("name");
  const inputType = document.getElementById("type");
  const inputDescription = document.getElementById("description");

  let editingId = null;
  const API = "/api/resources";

  /* =======================
     LISTAR
  ======================= */
  function loadResources() {
    fetch(`${API}/admin`, { headers: authHeaders() })
      .then(res => {
        if (!res.ok) throw new Error("Error cargando recursos");
        return res.json();
      })
      .then(data => {
        table.innerHTML = "";

        data.forEach(r => {
          table.innerHTML += `
            <tr>
              <td>${r.name}</td>
              <td>${r.type || "-"}</td>
              <td>
                <span class="badge ${r.active ? "bg-success" : "bg-secondary"}">
                  ${r.active ? "Activo" : "Inactivo"}
                </span>
              </td>
              <td>
                <button class="btn btn-sm btn-primary me-1"
                  onclick="editResource(${r.id}, '${r.name}', '${r.type || ""}', '${r.description || ""}')">
                  Editar
                </button>

                <button class="btn btn-sm ${r.active ? "btn-warning" : "btn-success"}"
                  onclick="toggleResource(${r.id})">
                  ${r.active ? "Desactivar" : "Activar"}
                </button>
              </td>
            </tr>
          `;
        });
      })
      .catch(err => console.error(err));
  }

  /* =======================
     GUARDAR
  ======================= */
  form.addEventListener("submit", e => {
    e.preventDefault();

    const payload = {
      name: inputName.value,
      type: inputType.value,
      description: inputDescription.value
    };

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${API}/${editingId}` : API;

    fetch(url, {
      method,
      headers: authHeaders(),
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error("Error guardando recurso");
        return res.json();
      })
      .then(() => {
        editingId = null;
        form.reset();
        loadResources();
      })
      .catch(err => console.error(err));
  });

  /* =======================
     EXPONER FUNCIONES
  ======================= */
  window.editResource = (id, name, type, description) => {
    editingId = id;
    inputName.value = name;
    inputType.value = type;
    inputDescription.value = description;
  };

  window.toggleResource = id => {
    fetch(`${API}/${id}/toggle`, {
      method: "PATCH",
      headers: authHeaders()
    }).then(loadResources);
  };

  loadResources();
});
