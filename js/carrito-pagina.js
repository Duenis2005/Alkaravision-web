const lista = document.getElementById("lista-carrito");
const cantidad = document.getElementById("cantidad");
const total = document.getElementById("total");
const vaciar = document.getElementById("vaciar");
const contador = document.querySelector(".cart span");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function actualizarContador(){

    if(contador){

        contador.textContent = carrito.reduce((s,p)=>s+p.cantidad,0);

    }

}

function mostrarCarrito(){

    lista.innerHTML="";

    let subtotal=0;

    carrito.forEach((producto,index)=>{

        let totalProducto=producto.precio*producto.cantidad;

        subtotal+=totalProducto;

        lista.innerHTML+=`

        <tr>

            <td>

                <div class="producto-tabla">

                    <img src="${producto.imagen}" alt="${producto.nombre}">

                    <span>${producto.nombre}</span>

                </div>

            </td>

            <td>

                L. ${producto.precio.toFixed(2)}

            </td>

            <td>

                <div class="cantidad-box">

                    <button class="menos" data-index="${index}">-</button>

                    <span>${producto.cantidad}</span>

                    <button class="mas" data-index="${index}">+</button>

                </div>

            </td>

            <td>

                L. ${totalProducto.toFixed(2)}

            </td>

            <td>

                <button class="eliminar"

                        data-index="${index}">

                        <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

    let isv=subtotal*0.15;

    let totalFinal=subtotal+isv;

    cantidad.textContent=carrito.reduce((s,p)=>s+p.cantidad,0);

    total.innerHTML=`

        <strong>Subtotal:</strong> L. ${subtotal.toFixed(2)}<br>

        <strong>ISV (15%):</strong> L. ${isv.toFixed(2)}<br>

        <strong>Total:</strong> L. ${totalFinal.toFixed(2)}

    `;

    actualizarContador();

    eventos();

}

function eventos(){

    document.querySelectorAll(".mas").forEach(btn=>{

        btn.onclick=()=>{

            carrito[btn.dataset.index].cantidad++;

            guardar();

        };

    });

    document.querySelectorAll(".menos").forEach(btn=>{

        btn.onclick=()=>{

            let p=carrito[btn.dataset.index];

            p.cantidad--;

            if(p.cantidad<=0){

                carrito.splice(btn.dataset.index,1);

            }

            guardar();

        };

    });

    document.querySelectorAll(".eliminar").forEach(btn=>{

        btn.onclick=()=>{

            carrito.splice(btn.dataset.index,1);

            guardar();

        };

    });

}

function guardar(){

    localStorage.setItem("carrito",JSON.stringify(carrito));

    mostrarCarrito();

}

vaciar.onclick=()=>{

    carrito=[];

    guardar();

};

mostrarCarrito();