"use strict";

const $ = id => document.getElementById(id);

const formulario = $("loginForm");
const correo = $("correo");
const password = $("password");
const togglePassword = $("togglePassword");
const recordar = $("recordarme");
const toast = $("toastLogin");

const CLAVE_SESION = "sesion";

function mostrarToast(mensaje, tipo = "error") {

    toast.textContent = mensaje;

    toast.className = "toast-login show";

    toast.style.background =
        tipo === "success"
            ? "#16a34a"
            : "#dc2626";

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}
function mostrarOcultarPassword() {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.replace(
            "fa-eye",
            "fa-eye-slash"
        );

    } else {

        password.type = "password";

        togglePassword.classList.replace(
            "fa-eye-slash",
            "fa-eye"
        );

    }

}

togglePassword.addEventListener(
    "click",
    mostrarOcultarPassword
);
function guardarSesion(tipo, usuario) {

    localStorage.setItem(

        CLAVE_SESION,

        JSON.stringify({

            tipo: tipo,

            usuario: usuario

        })

    );

}

function obtenerSesion() {

    return JSON.parse(

        localStorage.getItem(CLAVE_SESION)

    );

}

function cerrarSesion() {

    localStorage.removeItem(CLAVE_SESION);

}

function verificarSesion() {

    const sesion = obtenerSesion();

    if (!sesion) return;

    if (
        sesion.tipo === "cliente" &&
        localStorage.getItem("clienteActivo")
    ) {

        window.location.href = "dashboard-cliente.html";
        return;

    }

    if (
        sesion.tipo === "administrador" &&
        localStorage.getItem("administradorActivo")
    ) {

        window.location.href = "dashboard-admin.html";
        return;

    }

}
function iniciarSesionAdministrador(email, clave) {

    const administradores = JSON.parse(

        localStorage.getItem("administradores")

    ) || [];

    const administrador = administradores.find(admin =>

        admin.correo.toLowerCase() === email.toLowerCase() &&

        admin.password === clave &&

        admin.estado === "Activo"

    );

    if (!administrador) {

        return false;

    }

    guardarSesion(

        "administrador",

        administrador

    );
    localStorage.setItem(
        "administradorActivo",
        JSON.stringify(administrador)
    );

    mostrarToast(

        "Bienvenido " + administrador.nombre,

        "success"

    );

    setTimeout(() => {

        window.location.href = "dashboard-admin.html";

    }, 1000);

    return true;

}
function iniciarSesionCliente(email, clave) {

    const clientes = JSON.parse(

        localStorage.getItem("clientes")

    ) || [];

    const cliente = clientes.find(c =>

        c.correo.toLowerCase() === email.toLowerCase() &&

        c.password === clave &&

        c.estado === "Activo"

    );

    if (!cliente) {

        return false;

    }

    guardarSesion(

        "cliente",

        cliente

        
    );
    localStorage.setItem(
        "clienteActivo",
        JSON.stringify(cliente)
    );

    mostrarToast(

        "Bienvenido " + cliente.nombre,

        "success"

    );
    

    setTimeout(() => {

        window.location.href = "dashboard-cliente.html";

    }, 1000);

    return true;

}
function validarLogin() {

    const email = correo.value.trim().toLowerCase();

    const clave = password.value.trim();

    if (email === "") {

        mostrarToast("Ingrese su correo.");

        correo.focus();

        return;

    }

    if (clave === "") {

        mostrarToast("Ingrese su contraseña.");

        password.focus();

        return;

    }

    if (iniciarSesionAdministrador(email, clave)) {

        return;

    }

    if (iniciarSesionCliente(email, clave)) {

        return;

    }

    mostrarToast("Correo o contraseña incorrectos.");

}
formulario.addEventListener("submit", function(e) {

    e.preventDefault();

    validarLogin();

});


function recordarCorreo() {

    const correoGuardado = localStorage.getItem("correoRecordado");

    if (correoGuardado) {

        correo.value = correoGuardado;

        recordar.checked = true;

    }

    recordar.addEventListener("change", function () {

        if (this.checked) {

            localStorage.setItem(

                "correoRecordado",

                correo.value

            );

        } else {

            localStorage.removeItem("correoRecordado");

        }

    });

    correo.addEventListener("input", function () {

        if (recordar.checked) {

            localStorage.setItem(

                "correoRecordado",

                correo.value

            );

        }

    });

}



document.addEventListener("DOMContentLoaded", function () {

    verificarSesion();

    recordarCorreo();

    correo.focus();

});