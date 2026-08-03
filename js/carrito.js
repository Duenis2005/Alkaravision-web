let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const botones = document.querySelectorAll(".add-cart");
const contador = document.querySelector(".cart span");

function actualizarContador(){

    if(contador){

        contador.textContent = carrito.reduce((a,b)=>a+b.cantidad,0);

    }

}

actualizarContador();

botones.forEach(boton=>{

    boton.addEventListener("click",()=>{

        const nombre = boton.dataset.producto;
        const precio = Number(boton.dataset.precio);
        const imagen = "img/productos/" + boton.dataset.imagen;

        const existe = carrito.find(p=>p.nombre===nombre);

        if(existe){

            existe.cantidad++;

        }else{

            carrito.push({

                nombre,
                precio,
                imagen,
                cantidad:1

            });

        }

        localStorage.setItem("carrito",JSON.stringify(carrito));

        actualizarContador();

    });

});