// Cambiar entre formularios
document.getElementById("showRegister").onclick = () => {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
};

document.getElementById("showLogin").onclick = () => {
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
};

// LOGIN
document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: loginUser.value,
            password: loginPass.value
        })
    })
        .then(res => res.json())
        .then(data => loginMsg.innerText = data.message)
        .catch(() => loginMsg.innerText = "Error de conexión");
});

// REGISTRO
document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();

    fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: regUser.value,
            password: regPass.value
        })
    })
        .then(res => res.json())
        .then(data => registerMsg.innerText = data.message)
        .catch(() => registerMsg.innerText = "Error de conexión");
});
