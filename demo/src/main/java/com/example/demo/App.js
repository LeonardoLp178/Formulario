const saludoForm = document.querySelector(".saludoForm");
const respuesta = document.querySelector(".respuesta");

saludoForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nombre = document.querySelector("#nombre").value.trim();
    const apellido = document.querySelector("#apellido").value.trim();
    const correo = document.querySelector("#correo").value.trim();

    if (nombre == "" || apellido == "" || correo == "") {
        respuesta.textContent = "completa todos los campos.";
        respuesta.style.color = "red";
        return;
    }
    const datos = { nombre, apellido, correo };

    const resp = await fetch("/saludo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
    });

    const json = await resp.json();
    respuesta.textContent = json.mensaje;
    respuesta.style.color = "black";
});

