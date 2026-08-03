const $ = id => document.getElementById(id);

let cliente = JSON.parse(localStorage.getItem("clienteActivo"));



if (!cliente) {

    window.location.href = "login.html";

} else {

    document.addEventListener("DOMContentLoaded", () => {

        iniciarPortal();

    });

}

document.addEventListener("DOMContentLoaded", () => {
    iniciarPortal();
});

function iniciarPortal() {
    cargarFecha();
    cargarSaludo();
    cargarCliente();
    iniciarMenu();
    iniciarSidebar();
    iniciarModoOscuro();
}

function cargarFecha() {

    const fecha = $("fechaActual");

    if (!fecha) return;

    fecha.textContent = new Date().toLocaleDateString("es-HN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

function cargarSaludo() {

    const saludo = $("saludo");

    if (!saludo) return;

    const hora = new Date().getHours();

    if (hora < 12) {
        saludo.textContent = "Buenos días 👋";
    } else if (hora < 18) {
        saludo.textContent = "Buenas tardes 👋";
    } else {
        saludo.textContent = "Buenas noches 👋";
    }

}

function cargarCliente() {

    if (!cliente) return;

    if ($("nombreCliente"))
        $("nombreCliente").textContent = cliente.nombre || "Cliente";

    if ($("nombrePerfil"))
        $("nombrePerfil").textContent = cliente.nombre || "Cliente";

    if ($("correoPerfil"))
        $("correoPerfil").textContent = cliente.correo || "";

    if ($("telefonoPerfil"))
        $("telefonoPerfil").textContent = cliente.telefono || "";

    if ($("municipioPerfil"))
        $("municipioPerfil").textContent = cliente.municipio || "";

    if ($("direccionPerfil"))
        $("direccionPerfil").textContent = cliente.direccion || "";

    if ($("identidadPerfil"))
        $("identidadPerfil").textContent = cliente.identidad || "";

    if ($("fechaRegistro"))
        $("fechaRegistro").textContent = cliente.registro || "";

    if ($("planCliente"))
        $("planCliente").textContent = cliente.plan || "Fibra Óptica 300 Mbps";

    if ($("planServicio"))
        $("planServicio").textContent = cliente.plan || "Fibra Óptica 300 Mbps";

    if ($("velocidadServicio"))
        $("velocidadServicio").textContent = cliente.velocidad || "300 Mbps";

    if ($("estadoCliente"))
        $("estadoCliente").textContent = cliente.estado || "Activo";

    if ($("estadoServicio"))
        $("estadoServicio").textContent = cliente.estado || "Activo";

    if ($("direccionServicio"))
        $("direccionServicio").textContent = cliente.direccion || "";

    if ($("fotoMini") && cliente.foto)
        $("fotoMini").src = cliente.foto;

    if ($("fotoCliente") && cliente.foto)
        $("fotoCliente").src = cliente.foto;

}

function iniciarMenu() {
    console.log("Entró a iniciarMenu");
    const items = document.querySelectorAll(".sidebar nav ul li");
    const secciones = document.querySelectorAll(".seccion");

    items.forEach(item => {

        item.addEventListener("click", () => {

            items.forEach(i => i.classList.remove("active"));

            item.classList.add("active");

            const destino = item.dataset.section;

            secciones.forEach(sec => {
                sec.classList.remove("active");
            });

            const activa = document.getElementById(destino);

            if (activa) {
                activa.classList.add("active");
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

            if (window.innerWidth <= 992) {
                document.querySelector(".sidebar")?.classList.remove("active");
                $("overlay")?.classList.remove("active");
            }

        });

    });

}
function iniciarSidebar() {

    console.log("Entró a iniciarSidebar");

    $("btnMenu")?.addEventListener("click", () => {

        console.log("CLICK MENU");

        document.querySelector(".sidebar")?.classList.toggle("show");
        $("overlay")?.classList.toggle("show");

    });

    $("overlay")?.addEventListener("click", () => {

        document.querySelector(".sidebar")?.classList.remove("show");
        $("overlay")?.classList.remove("show");

    });

}

function iniciarModoOscuro() {

    const sw = $("modoOscuro");

    if (!sw) return;

    const activo = localStorage.getItem("modoOscuro") === "true";

    if (activo) {
        document.body.classList.add("dark");
        sw.checked = true;
    }

    sw.addEventListener("change", () => {

        document.body.classList.toggle("dark");

        localStorage.setItem(
            "modoOscuro",
            document.body.classList.contains("dark")
        );

    });

}

window.addEventListener("storage", () => {

    cliente = JSON.parse(localStorage.getItem("clienteActivo"));

    cargarCliente();

});const modalPerfil = $("modalPerfil");
const modalPassword = $("modalPassword");

function abrirModalPerfil() {

    if (!modalPerfil) return;

    $("editNombre").value = cliente.nombre || "";
    $("editTelefono").value = cliente.telefono || "";
    $("editMunicipio").value = cliente.municipio || "";
    $("editDireccion").value = cliente.direccion || "";

    modalPerfil.classList.add("active");

}

function cerrarModalPerfil() {

    modalPerfil?.classList.remove("active");

}

function abrirModalPassword() {

    modalPassword?.classList.add("active");

}

function cerrarModalPassword() {

    modalPassword?.classList.remove("active");

    if ($("nuevaPassword")) $("nuevaPassword").value = "";
    if ($("confirmarPassword")) $("confirmarPassword").value = "";

}

$("btnEditarPerfil")?.addEventListener("click", abrirModalPerfil);

$("btnEditarDatos")?.addEventListener("click", abrirModalPerfil);

$("cerrarModal")?.addEventListener("click", cerrarModalPerfil);

$("cancelarModal")?.addEventListener("click", cerrarModalPerfil);

modalPerfil?.addEventListener("click", e => {

    if (e.target === modalPerfil) {

        cerrarModalPerfil();

    }

});

$("guardarPerfil")?.addEventListener("click", () => {

    cliente.nombre = $("editNombre").value.trim();
    cliente.telefono = $("editTelefono").value.trim();
    cliente.municipio = $("editMunicipio").value.trim();
    cliente.direccion = $("editDireccion").value.trim();

    localStorage.setItem("clienteActivo", JSON.stringify(cliente));

    cargarCliente();

    cerrarModalPerfil();

    alert("Perfil actualizado correctamente.");

});

$("btnPasswordPerfil")?.addEventListener("click", abrirModalPassword);

$("btnPassword")?.addEventListener("click", abrirModalPassword);

$("cerrarPassword")?.addEventListener("click", cerrarModalPassword);

$("cancelarPassword")?.addEventListener("click", cerrarModalPassword);

modalPassword?.addEventListener("click", e => {

    if (e.target === modalPassword) {

        cerrarModalPassword();

    }

});

$("guardarPassword")?.addEventListener("click", () => {

    const nueva = $("nuevaPassword").value.trim();

    const confirmar = $("confirmarPassword").value.trim();

    if (nueva === "" || confirmar === "") {

        alert("Complete todos los campos.");

        return;

    }

    if (nueva !== confirmar) {

        alert("Las contraseñas no coinciden.");

        return;

    }

    cliente.password = nueva;

    localStorage.setItem("clienteActivo", JSON.stringify(cliente));

    cerrarModalPassword();

    alert("Contraseña actualizada correctamente.");

});

$("btnCambiarFoto")?.addEventListener("click", () => {

    $("subirFoto")?.click();

});

$("subirFoto")?.addEventListener("change", e => {

    const archivo = e.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = ev => {

        cliente.foto = ev.target.result;

        localStorage.setItem("clienteActivo", JSON.stringify(cliente));

        cargarCliente();

    };

    reader.readAsDataURL(archivo);

});

$("btnCambiarPortada")?.addEventListener("click", () => {

    $("subirPortada")?.click();

});

$("subirPortada")?.addEventListener("change", e => {

    const archivo = e.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = ev => {

        $("portadaCliente").src = ev.target.result;

    };

    reader.readAsDataURL(archivo);

});$("btnCambiarPlan")?.addEventListener("click", () => {

    alert("Tu solicitud de cambio de plan fue enviada correctamente.");

});

$("btnReiniciarRouter")?.addEventListener("click", () => {

    if (!confirm("¿Desea reiniciar el router?")) return;

    alert("El router se reiniciará en unos segundos.");

});

$("btnPagar")?.addEventListener("click", () => {

    document.querySelector('[data-section="pagos"]')?.click();

});

$("btnSoporte")?.addEventListener("click", () => {

    document.querySelector('[data-section="soporte"]')?.click();

});

$("accionPagar")?.addEventListener("click", () => {

    document.querySelector('[data-section="pagos"]')?.click();

});

$("accionFacturas")?.addEventListener("click", () => {

    document.querySelector('[data-section="facturas"]')?.click();

});

$("accionSoporte")?.addEventListener("click", () => {

    document.querySelector('[data-section="soporte"]')?.click();

});

$("accionPlan")?.addEventListener("click", () => {

    document.querySelector('[data-section="servicio"]')?.click();

});

$("accionCobertura")?.addEventListener("click", () => {

    alert("Próximamente podrás consultar el mapa de cobertura.");

});

$("accionContacto")?.addEventListener("click", () => {

    document.querySelector('[data-section="soporte"]')?.click();

});

document.querySelectorAll(".btn-pagar").forEach(btn => {

    btn.addEventListener("click", () => {

        alert("Pago procesado correctamente.");

    });

});

document.querySelectorAll(".btn-pdf").forEach(btn => {

    btn.addEventListener("click", () => {

        alert("La factura PDF comenzará a descargarse.");

    });

});

document.querySelectorAll(".metodo").forEach(metodo => {

    metodo.addEventListener("click", () => {

        document.querySelectorAll(".metodo").forEach(item => {

            item.classList.remove("active");

        });

        metodo.classList.add("active");

    });

});

$("btnPagarAhora")?.addEventListener("click", () => {

    const metodo = document.querySelector(".metodo.active");

    if (!metodo) {

        alert("Seleccione un método de pago.");

        return;

    }

    alert("Pago realizado correctamente.");

});$("btnReportarFalla")?.addEventListener("click", () => {

    const descripcion = prompt("Describe la falla:");

    if (!descripcion) return;

    alert("Tu reporte fue enviado correctamente.");

});

$("btnVisitaTecnica")?.addEventListener("click", () => {

    const fecha = prompt("Ingrese la fecha para la visita:");

    if (!fecha) return;

    alert("La visita técnica fue solicitada para " + fecha);

});

$("btnTickets")?.addEventListener("click", () => {

    alert(
`TICKETS

#1001 - En revisión
#1002 - Resuelto
#1003 - Pendiente`
    );

});

document.querySelectorAll(".contacto-card").forEach(card => {

    card.addEventListener("click", () => {

        const titulo = card.querySelector("h4").textContent;

        alert(titulo);

    });

});

document.querySelectorAll(".faq-item").forEach(item => {

    const respuesta = item.querySelector("p");

    if (respuesta) {

        respuesta.style.display = "none";

    }

    item.addEventListener("click", () => {

        if (!respuesta) return;

        respuesta.style.display =
            respuesta.style.display === "block"
                ? "none"
                : "block";

    });

});

document.querySelectorAll(".eliminar-notificacion").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.closest(".notificacion-card")?.remove();

        actualizarContador();

    });

});

$("btnLimpiarNotificaciones")?.addEventListener("click", () => {

    if (!confirm("¿Eliminar todas las notificaciones?")) return;

    document.querySelectorAll(".notificacion-card").forEach(card => {

        card.remove();

    });

    actualizarContador();

});

function actualizarContador() {

    const total = document.querySelectorAll(".notificacion-card").length;

    if ($("contadorNotificaciones")) {

        $("contadorNotificaciones").textContent = total;

    }

}

actualizarContador();

$("btnNotificaciones")?.addEventListener("click", () => {

    document.querySelector('[data-section="notificaciones"]')?.click();

});

$("btnModoOscuro")?.addEventListener("click", () => {

    const check = $("modoOscuro");

    if (!check) return;

    check.checked = !check.checked;

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "modoOscuro",
        document.body.classList.contains("dark")
    );

});

$("activarNotificaciones")?.addEventListener("change", e => {

    localStorage.setItem(
        "notificaciones",
        e.target.checked
    );

});

$("idioma")?.addEventListener("change", e => {

    localStorage.setItem(
        "idioma",
        e.target.value
    );

});

function cerrarSesion() {

    if (!confirm("¿Desea cerrar sesión?")) {

        return;
    }

    localStorage.removeItem("clienteActivo");
    localStorage.removeItem("administradorActivo");
    localStorage.removeItem("sesion");

    window.location.href = "index.html";

}

$("btnCerrarSesion")?.addEventListener("click", cerrarSesion);

$("cerrarSesion")?.addEventListener("click", cerrarSesion);

console.log("Mi Alkaravision iniciado correctamente.");