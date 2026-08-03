document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("recuperarForm");

    const correo = document.getElementById("correo");
    const nuevaPassword = document.getElementById("nuevaPassword");
    const confirmarPassword = document.getElementById("confirmarPassword");

    const toggleNueva = document.getElementById("toggleNueva");
    const toggleConfirmar = document.getElementById("toggleConfirmar");


    // ============================
    // Mostrar / Ocultar contraseña
    // ============================

    toggleNueva.addEventListener("click", () => {

        if (nuevaPassword.type === "password") {

            nuevaPassword.type = "text";

            toggleNueva.classList.remove("fa-eye");
            toggleNueva.classList.add("fa-eye-slash");

        } else {

            nuevaPassword.type = "password";

            toggleNueva.classList.remove("fa-eye-slash");
            toggleNueva.classList.add("fa-eye");

        }

    });


    toggleConfirmar.addEventListener("click", () => {

        if (confirmarPassword.type === "password") {

            confirmarPassword.type = "text";

            toggleConfirmar.classList.remove("fa-eye");
            toggleConfirmar.classList.add("fa-eye-slash");

        } else {

            confirmarPassword.type = "password";

            toggleConfirmar.classList.remove("fa-eye-slash");
            toggleConfirmar.classList.add("fa-eye");

        }

    });


    // ============================
    // Recuperar contraseña
    // ============================

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = correo.value.trim().toLowerCase();

        const nuevaClave = nuevaPassword.value.trim();

        const confirmarClave = confirmarPassword.value.trim();


        // Validar campos vacíos

        if (email === "" || nuevaClave === "" || confirmarClave === "") {

            alert("Por favor complete todos los campos.");

            return;

        }


        // Validar longitud mínima

        if (nuevaClave.length < 6) {

            alert("La contraseña debe tener al menos 6 caracteres.");

            return;

        }


        // Validar coincidencia

        if (nuevaClave !== confirmarClave) {

            alert("Las contraseñas no coinciden.");

            return;

        }


        // Obtener clientes

        let clientes = JSON.parse(localStorage.getItem("clientes")) || [];


        // Buscar usuario

        const indice = clientes.findIndex(cliente => cliente.correo === email);


        if (indice === -1) {

            alert("No existe una cuenta registrada con ese correo.");

            return;

        }


        // Actualizar contraseña

        clientes[indice].password = nuevaClave;


        // Guardar nuevamente

        localStorage.setItem("clientes", JSON.stringify(clientes));


        // Mensaje de éxito

        alert("¡Contraseña actualizada correctamente!\n\nAhora puedes iniciar sesión con tu nueva contraseña.");


        // Limpiar formulario

        formulario.reset();


        // Redireccionar

        window.location.href = "login.html";

    });

});