const API = "/api";

document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();

  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
    .then(res => {
      if (!res.ok) throw new Error("Credenciales inválidas");
      return res.json();
    })
    .then(data => {
      localStorage.setItem("token", data.token);
      window.location.href = "dashboard.html";
    })
    .catch(() => {
      const err = document.getElementById("error");
      err.classList.remove("d-none");
      err.innerText = "Credenciales incorrectas";
    });
});
