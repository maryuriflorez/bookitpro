document.addEventListener("DOMContentLoaded", () => {
  const table = document.getElementById("usersTable");
  const form = document.getElementById("userForm");

  function loadUsers() {
    fetch("/api/admin/users", { headers: authHeaders() })
      .then(r => r.json())
      .then(data => {
        table.innerHTML = "";
        data.forEach(u => {
          table.innerHTML += `
            <tr>
              <td>${u.email}</td>
              <td>${u.role}</td>
            </tr>
          `;
        });
      });
  }

  form.addEventListener("submit", e => {
    e.preventDefault();

    fetch("/api/admin/users", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        email: email.value,
        password: password.value,
        role: role.value
      })
    }).then(() => {
      form.reset();
      loadUsers();
    });
  });

  loadUsers();
});
