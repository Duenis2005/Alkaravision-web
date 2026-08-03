document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("registroForm");

    formulario.addEventListener("submit", function(e){

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const identidad = document.getElementById("identidad").value.trim();
        const fecha = document.getElementById("fecha").value;
        const telefono = document.getElementById("telefono").value.trim();
        const correo = document.getElementById("correo").value.trim().toLowerCase();
        const municipio = document.getElementById("municipio").value;
        const direccion = document.getElementById("direccion").value.trim();
        const servicio = document.getElementById("servicio").value;
        const password = document.getElementById("password").value;
        const confirmar = document.getElementById("confirmar").value;

        if(
            nombre === "" ||
            identidad === "" ||
            fecha === "" ||
            telefono === "" ||
            correo === "" ||
            municipio === "" ||
            direccion === "" ||
            servicio === "" ||
            password === "" ||
            confirmar === ""
        ){

            alert("Debe completar todos los campos.");

            return;

        }

        if(password !== confirmar){

            alert("Las contraseñas no coinciden.");

            return;

        }

        if(password.length < 6){

            alert("La contraseña debe tener al menos 6 caracteres.");

            return;

        }

        let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

        const existe = clientes.find(cliente => cliente.correo === correo);

        if(existe){

            alert("Ya existe una cuenta registrada con este correo.");

            return;

        }

        const nuevoCliente = {

            id: Date.now(),

            nombre: nombre,

            identidad: identidad,

            fechaNacimiento: fecha,

            telefono: telefono,

            correo: correo,

            municipio: municipio,

            direccion: direccion,

            servicio: servicio,

            password: password,

            estado: "Activo",

            fechaRegistro: new Date().toLocaleDateString()

        };

        clientes.push(nuevoCliente);

        localStorage.setItem("clientes", JSON.stringify(clientes));

        alert("Cuenta creada correctamente. Ahora puedes iniciar sesión.");

        formulario.reset();

        setTimeout(() => {

            window.location.href = "login.html";

        }, 2000);

    });

});