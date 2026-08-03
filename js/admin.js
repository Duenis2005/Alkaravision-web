"use strict";

const $ = id => document.getElementById(id);

const $$ = selector => document.querySelectorAll(selector);

let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

let productos = JSON.parse(localStorage.getItem("productos")) || [];

let planes = JSON.parse(localStorage.getItem("planes")) || [];

let facturas = JSON.parse(localStorage.getItem("facturas")) || [];

let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

let administradores = JSON.parse(localStorage.getItem("administradores")) || [];

let clienteActual = -1;

let productoActual = -1;

let planActual = -1;

let facturaActual = -1;

let ticketActual = -1;

let administradorActual = -1;

function guardarDatos() {

    localStorage.setItem("clientes", JSON.stringify(clientes));

    localStorage.setItem("productos", JSON.stringify(productos));

    localStorage.setItem("planes", JSON.stringify(planes));

    localStorage.setItem("facturas", JSON.stringify(facturas));

    localStorage.setItem("tickets", JSON.stringify(tickets));

    localStorage.setItem("administradores", JSON.stringify(administradores));

}

function mostrarToast(mensaje, tipo = "success") {

    const toast = $("toast");

    if (!toast) return;

    toast.textContent = mensaje;

    toast.className = "toast show";

    toast.classList.add(tipo);

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

function cambiarSeccion(id) {

    $$(".admin-section").forEach(seccion => {

        seccion.classList.remove("active");

    });

    const seccion = $(id);

    if (seccion) {

        seccion.classList.add("active");

    }

    $$(".menu li").forEach(item => {

        item.classList.remove("active");

        if (item.dataset.section === id) {

            item.classList.add("active");

        }

    });

    const titulo = $("tituloPagina");

    if (titulo) {

        const menu = document.querySelector(`.menu li[data-section="${id}"] span`);

        if (menu) {

            titulo.textContent = menu.textContent;

        }

    }

}

function cerrarSesion() {

    if (!confirm("¿Desea cerrar sesión?")) return;

    localStorage.removeItem("administradorActivo");

    localStorage.removeItem("sesion");

    window.location.href = "index.html";

}

function iniciarMenu() {

    $$(".menu li").forEach(item => {

        item.addEventListener("click", () => {

            cambiarSeccion(item.dataset.section);

        });

    });

}
function cargarDashboard() {

    actualizarTarjetas();

    cargarUltimosClientes();

    cargarActividadReciente();

    cargarResumen();

}

function actualizarTarjetas() {

    $("totalClientes").textContent = clientes.length;

    $("serviciosActivos").textContent = clientes.filter(

        cliente => cliente.estado === "Activo"

    ).length;

    const ingresos = facturas.reduce(

        (total, factura) => total + Number(factura.total || 0),

        0

    );

    $("ingresosMes").textContent =

        "L. " + ingresos.toFixed(2);

    $("ticketsPendientes").textContent = tickets.filter(

        ticket =>

            ticket.estado === "Pendiente" ||

            ticket.estado === "Abierto"

    ).length;

}

function cargarUltimosClientes() {

    const tbody = $("tablaUltimosClientes");

    tbody.innerHTML = "";

    if (clientes.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="4">

                    No hay clientes registrados.

                </td>

            </tr>

        `;

        return;

    }

    clientes

        .slice(-5)

        .reverse()

        .forEach(cliente => {

            tbody.innerHTML += `

                <tr>

                    <td>${cliente.nombre}</td>

                    <td>${cliente.municipio}</td>

                    <td>${cliente.plan}</td>

                    <td>${cliente.estado}</td>

                </tr>

            `;

        });

}

function cargarActividadReciente() {

    const lista = $("actividadReciente");

    lista.innerHTML = "";

    if (clientes.length === 0) {

        lista.innerHTML = `

            <li>

                No hay actividad reciente.

            </li>

        `;

        return;

    }

    clientes

        .slice(-5)

        .reverse()

        .forEach(cliente => {

            lista.innerHTML += `

                <li>

                    <strong>${cliente.nombre}</strong>

                    <br>

                    Cliente registrado correctamente.

                </li>

            `;

        });

}

function cargarResumen() {

    $("clientesHoy").textContent = clientes.length;

    $("facturasHoy").textContent = facturas.length;

    $("instalacionesPendientes").textContent = clientes.filter(

        cliente => cliente.estado === "Pendiente"

    ).length;

    $("ticketsAbiertos").textContent = tickets.filter(

        ticket => ticket.estado === "Abierto"

    ).length;

}

function refrescarDashboard() {

    cargarDashboard();

}
document.addEventListener("DOMContentLoaded", () => {

    iniciarMenu();

    iniciarClientes();

    iniciarProductos();

    iniciarPlanes();

    iniciarFacturas();

    iniciarSoporte();

    iniciarAdministradores();

    cambiarSeccion("dashboard");

    cargarDashboard();

    cargarClientes();

    cargarProductos();

    cargarPlanes();

    cargarFacturas();

    cargarTickets();

    cargarAdministradores();

    document.querySelector(".logout")?.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            cerrarSesion();

        }
    );

});


const modalCliente = $("modalCliente");

function iniciarClientes() {

    $("btnNuevoCliente")?.addEventListener(

        "click",

        nuevoCliente

    );

    $("cerrarModalCliente")?.addEventListener(

        "click",

        cerrarModalCliente

    );

    $("cancelarCliente")?.addEventListener(

        "click",

        cerrarModalCliente

    );

    modalCliente?.addEventListener(

        "click",

        e => {

            if (e.target === modalCliente) {

                cerrarModalCliente();

            }

        }

    );

    $("guardarCliente")?.addEventListener(

        "click",

        guardarCliente

    );

}

function nuevoCliente() {

    clienteActual = -1;

    limpiarFormularioCliente();

    $("tituloModalCliente").textContent =

        "Nuevo Cliente";

    abrirModalCliente();

}

function abrirModalCliente() {

    modalCliente.classList.add("active");

}

function cerrarModalCliente() {

    modalCliente.classList.remove("active");

}

function limpiarFormularioCliente() {

    $("nombreCliente").value = "";

    $("identidadCliente").value = "";

    $("correoCliente").value = "";

    $("passwordCliente").value = "";

    $("telefonoCliente").value = "";

    $("municipioCliente").selectedIndex = 0;

    $("planCliente").selectedIndex = 0;

    $("direccionCliente").value = "";

    $("estadoCliente").selectedIndex = 0;

}

function guardarCliente() {

    const cliente = {

        id:

            clienteActual === -1

                ? Date.now()

                : clientes[clienteActual].id,

        nombre:

            $("nombreCliente").value.trim(),

        identidad:

            $("identidadCliente").value.trim(),

        correo:

            $("correoCliente").value.trim(),

        password:

            $("passwordCliente").value,

        telefono:

            $("telefonoCliente").value.trim(),

        municipio:

            $("municipioCliente").value,

        plan:

            $("planCliente").value,

        direccion:

            $("direccionCliente").value.trim(),

        estado:

            $("estadoCliente").value

    };

    if (

        cliente.nombre === "" ||

        cliente.identidad === "" ||

        cliente.correo === "" ||

        cliente.password === "" ||

        cliente.telefono === ""

    ) {

        mostrarToast(

            "Complete todos los campos.",

            "error"

        );

        return;

    }

    const correoExiste = clientes.some(

        (c, i) =>

            c.correo.toLowerCase() ===

            cliente.correo.toLowerCase() &&

            i !== clienteActual

    );

    if (correoExiste) {

        mostrarToast(

            "El correo ya está registrado.",

            "error"

        );

        return;

    }

    if (clienteActual === -1) {

        clientes.push(cliente);

        mostrarToast(

            "Cliente registrado correctamente."

        );

    } else {

        clientes[clienteActual] = cliente;

        mostrarToast(

            "Cliente actualizado correctamente."

        );

    }

    guardarDatos();

    cargarClientes();

    refrescarDashboard();

    cerrarModalCliente();

}
function cargarClientes() {

    const tbody = $("clientesBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (clientes.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="8">

                    No hay clientes registrados.

                </td>

            </tr>

        `;

        return;

    }

    clientes.forEach((cliente, index) => {

        let clase = "badge-success";

        if (cliente.estado === "Pendiente") {

            clase = "badge-warning";

        }

        if (cliente.estado === "Suspendido") {

            clase = "badge-danger";

        }

        tbody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${cliente.nombre}</td>

                <td>${cliente.identidad}</td>

                <td>${cliente.telefono}</td>

                <td>${cliente.municipio}</td>

                <td>${cliente.plan}</td>

                <td>

                    <span class="${clase}">

                        ${cliente.estado}

                    </span>

                </td>

                <td>

                    <button class="btn-table btn-edit"

                        onclick="editarCliente(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button class="btn-table btn-delete"

                        onclick="eliminarCliente(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}

function editarCliente(index) {

    clienteActual = index;

    const cliente = clientes[index];

    $("nombreCliente").value = cliente.nombre;

    $("identidadCliente").value = cliente.identidad;

    $("correoCliente").value = cliente.correo;

    $("passwordCliente").value = cliente.password;

    $("telefonoCliente").value = cliente.telefono;

    $("municipioCliente").value = cliente.municipio;

    $("planCliente").value = cliente.plan;

    $("direccionCliente").value = cliente.direccion;

    $("estadoCliente").value = cliente.estado;

    $("tituloModalCliente").textContent =

        "Editar Cliente";

    abrirModalCliente();

}

function eliminarCliente(index) {

    if (!confirm("¿Desea eliminar este cliente?")) {

        return;

    }

    clientes.splice(index, 1);

    guardarDatos();

    cargarClientes();

    refrescarDashboard();

    mostrarToast(

        "Cliente eliminado correctamente."

    );

}

function buscarClientes() {

    const texto = $("buscarCliente")

        .value

        .toLowerCase()

        .trim();

    document.querySelectorAll(

        "#clientesBody tr"

    ).forEach(fila => {

        fila.style.display =

            fila.innerText

                .toLowerCase()

                .includes(texto)

            ? ""

            : "none";

    });

}

function filtrarClientes() {

    const estado = $("filtroEstado").value;

    const plan = $("filtroPlan").value;

    document.querySelectorAll(

        "#clientesBody tr"

    ).forEach(fila => {

        const texto = fila.innerText;

        const okEstado =

            estado === "" ||

            texto.includes(estado);

        const okPlan =

            plan === "" ||

            texto.includes(plan);

        fila.style.display =

            okEstado && okPlan

                ? ""

                : "none";

    });

}

$("buscarCliente")?.addEventListener(

    "keyup",

    buscarClientes

);

$("filtroEstado")?.addEventListener(

    "change",

    filtrarClientes

);

$("filtroPlan")?.addEventListener(

    "change",

    filtrarClientes

);

window.editarCliente = editarCliente;

window.eliminarCliente = eliminarCliente;


const modalProducto = $("modalProducto");

function iniciarProductos() {

    $("btnNuevoProducto")?.addEventListener(
        "click",
        nuevoProducto
    );

    $("cerrarModalProducto")?.addEventListener(
        "click",
        cerrarModalProducto
    );

    $("cancelarProducto")?.addEventListener(
        "click",
        cerrarModalProducto
    );

    modalProducto?.addEventListener(
        "click",
        e => {

            if (e.target === modalProducto) {

                cerrarModalProducto();

            }

        }

    );

    $("guardarProducto")?.addEventListener(
        "click",
        guardarProducto
    );

}

function nuevoProducto() {

    productoActual = -1;

    limpiarFormularioProducto();

    $("tituloModalProducto").textContent =
        "Nuevo Producto";

    abrirModalProducto();

}

function abrirModalProducto() {

    modalProducto.classList.add("active");

}

function cerrarModalProducto() {

    modalProducto.classList.remove("active");

}

function limpiarFormularioProducto() {

    $("nombreProducto").value = "";

    $("categoriaProducto").selectedIndex = 0;

    $("precioProducto").value = "";

    $("stockProducto").value = "";

    $("estadoProducto").selectedIndex = 0;

    $("descripcionProducto").value = "";

    $("imagenProducto").value = "";

}

function guardarProducto() {

    const archivo = $("imagenProducto").files[0];

    const producto = {

        id: productoActual === -1
            ? Date.now()
            : productos[productoActual].id,

        nombre: $("nombreProducto").value.trim(),

        categoria: $("categoriaProducto").value,

        precio: Number($("precioProducto").value),

        stock: Number($("stockProducto").value),

        estado: $("estadoProducto").value,

        descripcion: $("descripcionProducto").value.trim(),

        imagen: archivo
            ? URL.createObjectURL(archivo)
            : productoActual === -1
                ? ""
                : productos[productoActual].imagen

    };

    if (

        producto.nombre === "" ||

        producto.precio <= 0 ||

        producto.stock < 0

    ) {

        mostrarToast(
            "Complete correctamente los campos.",
            "error"
        );

        return;

    }

    if (productoActual === -1) {

        productos.push(producto);

        mostrarToast(
            "Producto registrado correctamente."
        );

    }

    else {

        productos[productoActual] = producto;

        mostrarToast(
            "Producto actualizado correctamente."
        );

    }

    guardarDatos();

    cargarProductos();

    refrescarDashboard();

    cerrarModalProducto();

}
function cargarProductos() {

    const tbody = $("productosBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (productos.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="8">

                    No hay productos registrados.

                </td>

            </tr>

        `;

        return;

    }

    productos.forEach((producto, index) => {

        tbody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>

                    <img src="${producto.imagen || "img/logo/logo.png"}"

                    style="width:50px;height:50px;border-radius:8px;object-fit:cover;">

                </td>

                <td>${producto.nombre}</td>

                <td>${producto.categoria}</td>

                <td>L. ${Number(producto.precio).toFixed(2)}</td>

                <td>${producto.stock}</td>

                <td>

                    <span class="${producto.estado === "Disponible" ? "badge-success" : producto.estado === "Pocas Existencias" ? "badge-warning" : "badge-danger"}">

                        ${producto.estado}

                    </span>

                </td>

                <td>

                    <button

                        class="btn-table btn-edit"

                        onclick="editarProducto(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button

                        class="btn-table btn-delete"

                        onclick="eliminarProducto(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}

function editarProducto(index) {

    productoActual = index;

    const producto = productos[index];

    $("nombreProducto").value = producto.nombre;

    $("categoriaProducto").value = producto.categoria;

    $("precioProducto").value = producto.precio;

    $("stockProducto").value = producto.stock;

    $("estadoProducto").value = producto.estado;

    $("descripcionProducto").value = producto.descripcion;

    $("tituloModalProducto").textContent =

        "Editar Producto";

    abrirModalProducto();

}

function eliminarProducto(index) {

    if (!confirm("¿Desea eliminar este producto?")) {

        return;

    }

    productos.splice(index, 1);

    guardarDatos();

    cargarProductos();

    refrescarDashboard();

    mostrarToast(

        "Producto eliminado correctamente."

    );

}

function buscarProductos() {

    const texto = $("buscarProducto")

        .value

        .toLowerCase()

        .trim();

    document.querySelectorAll(

        "#productosBody tr"

    ).forEach(fila => {

        fila.style.display =

            fila.innerText

                .toLowerCase()

                .includes(texto)

            ? ""

            : "none";

    });

}

function filtrarProductos() {

    const categoria = $("filtroCategoria").value;

    const estado = $("filtroStock").value;

    document.querySelectorAll(

        "#productosBody tr"

    ).forEach(fila => {

        const texto = fila.innerText;

        const okCategoria =

            categoria === "" ||

            texto.includes(categoria);

        const okEstado =

            estado === "" ||

            texto.includes(estado);

        fila.style.display =

            okCategoria && okEstado

                ? ""

                : "none";

    });

}

$("buscarProducto")?.addEventListener(

    "keyup",

    buscarProductos

);

$("filtroCategoria")?.addEventListener(

    "change",

    filtrarProductos

);

$("filtroStock")?.addEventListener(

    "change",

    filtrarProductos

);

window.editarProducto = editarProducto;

window.eliminarProducto = eliminarProducto;


const modalPlan = $("modalPlan");

function iniciarPlanes() {

    $("btnNuevoPlan")?.addEventListener(
        "click",
        nuevoPlan
    );

    $("cerrarModalPlan")?.addEventListener(
        "click",
        cerrarModalPlan
    );

    $("cancelarPlan")?.addEventListener(
        "click",
        cerrarModalPlan
    );

    modalPlan?.addEventListener(
        "click",
        e => {

            if (e.target === modalPlan) {

                cerrarModalPlan();

            }

        }

    );

    $("guardarPlan")?.addEventListener(
        "click",
        guardarPlan
    );

}

function nuevoPlan() {

    planActual = -1;

    limpiarFormularioPlan();

    $("tituloModalPlan").textContent =
        "Nuevo Plan";

    abrirModalPlan();

}

function abrirModalPlan() {

    modalPlan.classList.add("active");

}

function cerrarModalPlan() {

    modalPlan.classList.remove("active");

}

function limpiarFormularioPlan() {

    $("nombrePlan").value = "";

    $("velocidadPlan").selectedIndex = 0;

    $("precioPlan").value = "";

    $("estadoPlan").selectedIndex = 0;

    $("serviciosPlan").value = "";

}

function guardarPlan() {

    const plan = {

        id: planActual === -1
            ? Date.now()
            : planes[planActual].id,

        nombre: $("nombrePlan").value.trim(),

        velocidad: $("velocidadPlan").value,

        precio: Number($("precioPlan").value),

        estado: $("estadoPlan").value,

        servicios: $("serviciosPlan").value.trim()

    };

    if (

        plan.nombre === "" ||

        plan.precio <= 0

    ) {

        mostrarToast(

            "Complete todos los campos.",

            "error"

        );

        return;

    }

    if (planActual === -1) {

        planes.push(plan);

        mostrarToast(

            "Plan registrado correctamente."

        );

    }

    else {

        planes[planActual] = plan;

        mostrarToast(

            "Plan actualizado correctamente."

        );

    }

    guardarDatos();

    cargarPlanes();

    refrescarDashboard();

    cerrarModalPlan();

}
function cargarPlanes() {

    const tbody = $("planesBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (planes.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="7">

                    No hay planes registrados.

                </td>

            </tr>

        `;

        return;

    }

    planes.forEach((plan, index) => {

        tbody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${plan.nombre}</td>

                <td>${plan.velocidad}</td>

                <td>L. ${Number(plan.precio).toFixed(2)}</td>

                <td>${plan.servicios}</td>

                <td>

                    <span class="${plan.estado === "Activo" ? "badge-success" : "badge-danger"}">

                        ${plan.estado}

                    </span>

                </td>

                <td>

                    <button

                        class="btn-table btn-edit"

                        onclick="editarPlan(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button

                        class="btn-table btn-delete"

                        onclick="eliminarPlan(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}

function editarPlan(index) {

    planActual = index;

    const plan = planes[index];

    $("nombrePlan").value = plan.nombre;

    $("velocidadPlan").value = plan.velocidad;

    $("precioPlan").value = plan.precio;

    $("estadoPlan").value = plan.estado;

    $("serviciosPlan").value = plan.servicios;

    $("tituloModalPlan").textContent =

        "Editar Plan";

    abrirModalPlan();

}

function eliminarPlan(index) {

    if (!confirm("¿Desea eliminar este plan?")) {

        return;

    }

    planes.splice(index, 1);

    guardarDatos();

    cargarPlanes();

    refrescarDashboard();

    mostrarToast(

        "Plan eliminado correctamente."

    );

}

function buscarPlanes() {

    const texto = $("buscarPlan")

        .value

        .toLowerCase()

        .trim();

    document.querySelectorAll(

        "#planesBody tr"

    ).forEach(fila => {

        fila.style.display =

            fila.innerText

                .toLowerCase()

                .includes(texto)

            ? ""

            : "none";

    });

}

function filtrarPlanes() {

    const velocidad = $("filtroVelocidad").value;

    const estado = $("filtroEstadoPlan").value;

    document.querySelectorAll(

        "#planesBody tr"

    ).forEach(fila => {

        const texto = fila.innerText;

        const okVelocidad =

            velocidad === "" ||

            texto.includes(velocidad);

        const okEstado =

            estado === "" ||

            texto.includes(estado);

        fila.style.display =

            okVelocidad && okEstado

                ? ""

                : "none";

    });

}

$("buscarPlan")?.addEventListener(

    "keyup",

    buscarPlanes

);

$("filtroVelocidad")?.addEventListener(

    "change",

    filtrarPlanes

);

$("filtroEstadoPlan")?.addEventListener(

    "change",

    filtrarPlanes

);

window.editarPlan = editarPlan;

window.eliminarPlan = eliminarPlan;


const modalFactura = $("modalFactura");

function iniciarFacturas() {

    $("btnNuevaFactura")?.addEventListener(
        "click",
        nuevaFactura
    );

    $("cerrarModalFactura")?.addEventListener(
        "click",
        cerrarModalFactura
    );

    $("cancelarFactura")?.addEventListener(
        "click",
        cerrarModalFactura
    );

    modalFactura?.addEventListener(
        "click",
        e => {

            if (e.target === modalFactura) {

                cerrarModalFactura();

            }

        }

    );

    $("guardarFactura")?.addEventListener(
        "click",
        guardarFactura
    );

}

function nuevaFactura() {

    facturaActual = -1;

    limpiarFormularioFactura();

    $("tituloModalFactura").textContent =
        "Nueva Factura";

    abrirModalFactura();

}

function abrirModalFactura() {

    modalFactura.classList.add("active");

}

function cerrarModalFactura() {

    modalFactura.classList.remove("active");

}

function limpiarFormularioFactura() {

    $("clienteFactura").value = "";

    $("fechaFactura").value = "";

    $("vencimientoFactura").value = "";

    $("totalFactura").value = "";

    $("estadoFactura").selectedIndex = 0;

    $("observacionFactura").value = "";

}

function guardarFactura() {

    const factura = {

        id: facturaActual === -1

            ? Date.now()

            : facturas[facturaActual].id,

        cliente: $("clienteFactura").value.trim(),

        fecha: $("fechaFactura").value,

        vencimiento: $("vencimientoFactura").value,

        total: Number($("totalFactura").value),

        estado: $("estadoFactura").value,

        observacion: $("observacionFactura").value.trim()

    };

    if (

        factura.cliente === "" ||

        factura.fecha === "" ||

        factura.vencimiento === "" ||

        factura.total <= 0

    ) {

        mostrarToast(

            "Complete todos los campos.",

            "error"

        );

        return;

    }

    if (facturaActual === -1) {

        facturas.push(factura);

        mostrarToast(

            "Factura registrada correctamente."

        );

    }

    else {

        facturas[facturaActual] = factura;

        mostrarToast(

            "Factura actualizada correctamente."

        );

    }

    guardarDatos();

    cargarFacturas();

    refrescarDashboard();

    cerrarModalFactura();

}
function cargarFacturas() {

    const tbody = $("facturasBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (facturas.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="7">

                    No hay facturas registradas.

                </td>

            </tr>

        `;

        return;

    }

    facturas.forEach((factura, index) => {

        const clase =

            factura.estado === "Pagada"

                ? "badge-success"

                : factura.estado === "Pendiente"

                    ? "badge-warning"

                    : "badge-danger";

        tbody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${factura.cliente}</td>

                <td>${factura.fecha}</td>

                <td>${factura.vencimiento}</td>

                <td>L. ${Number(factura.total).toFixed(2)}</td>

                <td>

                    <span class="${clase}">

                        ${factura.estado}

                    </span>

                </td>

                <td>

                    <button

                        class="btn-table btn-edit"

                        onclick="editarFactura(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button

                        class="btn-table btn-delete"

                        onclick="eliminarFactura(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}

function editarFactura(index) {

    facturaActual = index;

    const factura = facturas[index];

    $("clienteFactura").value = factura.cliente;

    $("fechaFactura").value = factura.fecha;

    $("vencimientoFactura").value = factura.vencimiento;

    $("totalFactura").value = factura.total;

    $("estadoFactura").value = factura.estado;

    $("observacionFactura").value = factura.observacion;

    $("tituloModalFactura").textContent =

        "Editar Factura";

    abrirModalFactura();

}

function eliminarFactura(index) {

    if (!confirm("¿Desea eliminar esta factura?")) {

        return;

    }

    facturas.splice(index, 1);

    guardarDatos();

    cargarFacturas();

    refrescarDashboard();

    mostrarToast(

        "Factura eliminada correctamente."

    );

}

function buscarFacturas() {

    const texto = $("buscarFactura")

        ?.value

        .toLowerCase()

        .trim();

    document.querySelectorAll(

        "#facturasBody tr"

    ).forEach(fila => {

        fila.style.display =

            fila.innerText

                .toLowerCase()

                .includes(texto)

            ? ""

            : "none";

    });

}

function filtrarFacturas() {

    const estado = $("filtroEstadoFactura")?.value;

    document.querySelectorAll(

        "#facturasBody tr"

    ).forEach(fila => {

        fila.style.display =

            estado === "" ||

            fila.innerText.includes(estado)

                ? ""

                : "none";

    });

}

$("buscarFactura")?.addEventListener(

    "keyup",

    buscarFacturas

);

$("filtroEstadoFactura")?.addEventListener(

    "change",

    filtrarFacturas

);

window.editarFactura = editarFactura;

window.eliminarFactura = eliminarFactura;


const modalTicket = $("modalTicket");

function iniciarSoporte() {

    $("btnNuevoTicket")?.addEventListener(
        "click",
        nuevoTicket
    );

    $("cerrarModalTicket")?.addEventListener(
        "click",
        cerrarModalTicket
    );

    $("cancelarTicket")?.addEventListener(
        "click",
        cerrarModalTicket
    );

    modalTicket?.addEventListener(
        "click",
        e => {

            if (e.target === modalTicket) {

                cerrarModalTicket();

            }

        }

    );

    $("guardarTicket")?.addEventListener(
        "click",
        guardarTicket
    );

}

function nuevoTicket() {

    ticketActual = -1;

    limpiarFormularioSoporte();

    $("tituloModalSoporte").textContent =
        "Nuevo Ticket";

    abrirModalSoporte();

}

function abrirModalTicket() {

    modalTicket.classList.add("active");

}

function cerrarModalTicket() {

    modalTicket.classList.remove("active");

}

function limpiarFormularioTicket() {

    $("clienteTicket").value = "";
    $("asuntoTicket").value = "";
    $("prioridadTicket").selectedIndex = 0;
    $("estadoTicket").selectedIndex = 0;
    $("descripcionTicket").value = "";

}

function guardarTicket() {

    const ticket = {

        id: ticketActual === -1

            ? Date.now()

            : tickets[ticketActual].id,

        cliente: $("clienteTicket").value.trim(),

        asunto: $("asuntoTicket").value.trim(),

        prioridad: $("prioridadTicket").value,

        estado: $("estadoTicket").value,

        descripcion: $("descripcionTicket").value.trim()

    };

    if (

        ticket.cliente === "" ||

        ticket.asunto === ""

    ) {

        mostrarToast(

            "Complete todos los campos.",

            "error"

        );

        return;

    }

    if (ticketActual === -1) {

        tickets.push(ticket);

        mostrarToast(

            "Ticket registrado correctamente."

        );

    }

    else {

        tickets[ticketActual] = ticket;

        mostrarToast(

            "Ticket actualizado correctamente."

        );

    }

    guardarDatos();

    cargarTickets();

    refrescarDashboard();

    cerrarModalTicket();

}
function cargarTickets() {

    const tbody = $("soportesBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (tickets.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="7">

                    No hay tickets registrados.

                </td>

            </tr>

        `;

        return;

    }

    tickets.forEach((ticket, index) => {

        let clase = "badge-success";

        if (ticket.estado === "Pendiente") {

            clase = "badge-warning";

        }

        if (ticket.estado === "Cerrado") {

            clase = "badge-danger";

        }

        tbody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${ticket.cliente}</td>

                <td>${ticket.asunto}</td>

                <td>${ticket.prioridad}</td>

                <td>

                    <span class="${clase}">

                        ${ticket.estado}

                    </span>

                </td>

                <td>${ticket.descripcion}</td>

                <td>

                    <button

                        class="btn-table btn-edit"

                        onclick="editarTicket(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button

                        class="btn-table btn-delete"

                        onclick="eliminarTicket(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}

function editarTicket(index) {

    ticketActual = index;

    const ticket = tickets[index];

    $("clienteSoporte").value = ticket.cliente;

    $("asuntoSoporte").value = ticket.asunto;

    $("prioridadSoporte").value = ticket.prioridad;

    $("estadoSoporte").value = ticket.estado;

    $("descripcionSoporte").value = ticket.descripcion;

    $("tituloModalSoporte").textContent =

        "Editar Ticket";

    abrirModalSoporte();

}

function eliminarTicket(index) {

    if (!confirm("¿Desea eliminar este ticket?")) {

        return;

    }

    tickets.splice(index, 1);

    guardarDatos();

    cargarTickets();

    refrescarDashboard();

    mostrarToast(

        "Ticket eliminado correctamente."

    );

}

function buscarTickets() {

    const texto = $("buscarSoporte")

        ?.value

        .toLowerCase()

        .trim();

    document.querySelectorAll(

        "#soportesBody tr"

    ).forEach(fila => {

        fila.style.display =

            fila.innerText

                .toLowerCase()

                .includes(texto)

            ? ""

            : "none";

    });

}

function filtrarTickets() {

    const estado = $("filtroEstadoSoporte")?.value;

    document.querySelectorAll(

        "#soportesBody tr"

    ).forEach(fila => {

        fila.style.display =

            estado === "" ||

            fila.innerText.includes(estado)

                ? ""

                : "none";

    });

}

$("buscarSoporte")?.addEventListener(

    "keyup",

    buscarTickets

);

$("filtroEstadoSoporte")?.addEventListener(

    "change",

    filtrarTickets

);

window.editarTicket = editarTicket;

window.eliminarTicket = eliminarTicket;


const modalAdministrador = $("modalAdministrador");

function iniciarAdministradores() {

    $("btnNuevoAdministrador")?.addEventListener(
        "click",
        nuevoAdministrador
    );

    $("cerrarModalAdministrador")?.addEventListener(
        "click",
        cerrarModalAdministrador
    );

    $("cancelarAdministrador")?.addEventListener(
        "click",
        cerrarModalAdministrador
    );

    modalAdministrador?.addEventListener(
        "click",
        e => {

            if (e.target === modalAdministrador) {

                cerrarModalAdministrador();

            }

        }
    );

    $("guardarAdministrador")?.addEventListener(
        "click",
        guardarAdministrador
    );

}

function nuevoAdministrador() {

    administradorActual = -1;

    limpiarFormularioAdministrador();

    $("tituloModalAdministrador").textContent =
        "Nuevo Administrador";

    abrirModalAdministrador();

}
function abrirModalAdministrador() {

    modalAdministrador.classList.add("active");

}

function cerrarModalAdministrador() {

    modalAdministrador.classList.remove("active");

}

function limpiarFormularioAdministrador() {

    $("fotoAdministrador").value = "";

    $("nombreAdministrador").value = "";

    $("usuarioAdministrador").value = "";

    $("correoAdministrador").value = "";

    $("telefonoAdministrador").value = "";

    $("passwordAdministrador").value = "";

    $("confirmarPasswordAdministrador").value = "";

    $("rolAdministrador").selectedIndex = 0;

    $("estadoAdministrador").selectedIndex = 0;

}

function guardarAdministrador() {

    if (

        $("passwordAdministrador").value !==

        $("confirmarPasswordAdministrador").value

    ) {

        mostrarToast(

            "Las contraseñas no coinciden.",

            "error"

        );

        return;

    }

    const archivo = $("fotoAdministrador").files[0];

    const administrador = {

        id: administradorActual === -1

            ? Date.now()

            : administradores[administradorActual].id,

        foto: archivo

            ? URL.createObjectURL(archivo)

            : administradorActual === -1

                ? ""

                : administradores[administradorActual].foto,

        nombre: $("nombreAdministrador").value.trim(),

        usuario: $("usuarioAdministrador").value.trim(),

        correo: $("correoAdministrador").value.trim(),

        telefono: $("telefonoAdministrador").value.trim(),

        password: $("passwordAdministrador").value,

        rol: $("rolAdministrador").value,

        estado: $("estadoAdministrador").value

    };

    if (

        administrador.nombre === "" ||

        administrador.usuario === "" ||

        administrador.correo === "" ||

        administrador.password === ""

    ) {

        mostrarToast(

            "Complete todos los campos.",

            "error"

        );

        return;

    }

    const existe = administradores.some(

        (admin, index) =>

            admin.usuario === administrador.usuario &&

            index !== administradorActual

    );

    if (existe) {

        mostrarToast(

            "El usuario ya existe.",

            "error"

        );

        return;

    }

    if (administradorActual === -1) {

        administradores.push(administrador);

        mostrarToast(

            "Administrador registrado correctamente."

        );

    }

    else {

        administradores[administradorActual] = administrador;

        mostrarToast(

            "Administrador actualizado correctamente."

        );

    }

    guardarDatos();

    cargarAdministradores();

    refrescarDashboard();

    cerrarModalAdministrador();

}
function cargarAdministradores() {

    const tbody = $("administradoresBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (administradores.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="9">

                    No hay administradores registrados.

                </td>

            </tr>

        `;

        return;

    }

    administradores.forEach((admin, index) => {

        const clase = admin.estado === "Activo"

            ? "badge-success"

            : "badge-danger";

        tbody.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>

                    <img

                        src="${admin.foto || "img/logo/logo.png"}"

                        style="width:45px;height:45px;border-radius:50%;object-fit:cover;"

                    >

                </td>

                <td>${admin.nombre}</td>

                <td>${admin.usuario}</td>

                <td>${admin.correo}</td>

                <td>${admin.telefono}</td>

                <td>${admin.rol}</td>

                <td>

                    <span class="${clase}">

                        ${admin.estado}

                    </span>

                </td>

                <td>

                    <button

                        class="btn-table btn-edit"

                        onclick="editarAdministrador(${index})">

                        <i class="fa-solid fa-pen"></i>

                    </button>

                    <button

                        class="btn-table btn-delete"

                        onclick="eliminarAdministrador(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });

}

function editarAdministrador(index) {

    administradorActual = index;

    const admin = administradores[index];

    $("nombreAdministrador").value = admin.nombre;

    $("usuarioAdministrador").value = admin.usuario;

    $("correoAdministrador").value = admin.correo;

    $("telefonoAdministrador").value = admin.telefono;

    $("passwordAdministrador").value = admin.password;

    $("confirmarPasswordAdministrador").value = admin.password;

    $("rolAdministrador").value = admin.rol;

    $("estadoAdministrador").value = admin.estado;

    $("tituloModalAdministrador").textContent =

        "Editar Administrador";

    abrirModalAdministrador();

}

function eliminarAdministrador(index) {

    if (!confirm("¿Desea eliminar este administrador?")) {

        return;

    }

    administradores.splice(index, 1);

    guardarDatos();

    cargarAdministradores();

    refrescarDashboard();

    mostrarToast(

        "Administrador eliminado correctamente."

    );

}

function buscarAdministradores() {

    const texto = $("buscarAdministrador")

        ?.value

        .toLowerCase()

        .trim();

    document.querySelectorAll(

        "#administradoresBody tr"

    ).forEach(fila => {

        fila.style.display =

            fila.innerText

                .toLowerCase()

                .includes(texto)

            ? ""

            : "none";

    });

}

function filtrarAdministradores() {

    const rol = $("filtroRolAdministrador")?.value;

    const estado = $("filtroEstadoAdministrador")?.value;

    document.querySelectorAll(

        "#administradoresBody tr"

    ).forEach(fila => {

        const texto = fila.innerText;

        const okRol =

            rol === "" ||

            texto.includes(rol);

        const okEstado =

            estado === "" ||

            texto.includes(estado);

        fila.style.display =

            okRol && okEstado

                ? ""

                : "none";

    });

}

$("buscarAdministrador")?.addEventListener(

    "keyup",

    buscarAdministradores

);

$("filtroRolAdministrador")?.addEventListener(

    "change",

    filtrarAdministradores

);

$("filtroEstadoAdministrador")?.addEventListener(

    "change",

    filtrarAdministradores

);

window.editarAdministrador = editarAdministrador;

window.eliminarAdministrador = eliminarAdministrador;
function cargarReportes() {

    if ($("reporteTotalClientes")) {

        $("reporteTotalClientes").textContent = clientes.length;

    }

    if ($("reporteTotalProductos")) {

        $("reporteTotalProductos").textContent = productos.length;

    }

    if ($("reporteTotalPlanes")) {

        $("reporteTotalPlanes").textContent = planes.length;

    }

    if ($("reporteTotalFacturas")) {

        $("reporteTotalFacturas").textContent = facturas.length;

    }

    if ($("reporteTotalTickets")) {

        $("reporteTotalTickets").textContent = tickets.length;

    }

    if ($("reporteTotalAdministradores")) {

        $("reporteTotalAdministradores").textContent = administradores.length;

    }

    cargarTablaReporteClientes();

}

function cargarTablaReporteClientes() {

    const tbody = $("reporteClientesBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (clientes.length === 0) {

        tbody.innerHTML = `

            <tr>

                <td colspan="5">

                    No hay datos disponibles.

                </td>

            </tr>

        `;

        return;

    }

    clientes.forEach(cliente => {

        tbody.innerHTML += `

            <tr>

                <td>${cliente.nombre}</td>

                <td>${cliente.plan}</td>

                <td>${cliente.municipio}</td>

                <td>${cliente.estado}</td>

                <td>${cliente.telefono}</td>

            </tr>

        `;

    });

}

function actualizarTodo() {

    cargarDashboard();

    cargarClientes();

    cargarProductos();

    cargarPlanes();

    cargarFacturas();

    cargarTickets();

    cargarAdministradores();

    cargarReportes();

}