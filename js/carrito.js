let carrito = JSON.parse(localStorage.getItem("carrito")) || [];



const contador = document.querySelector(".cart span");



function actualizarContador(){

   if(contador){

       contador.textContent = carrito.reduce((a,b)=>a+b.cantidad,0);

   }

}



actualizarContador();



document.querySelectorAll(".producto-card").forEach(card=>{



   const qtyValor = card.querySelector(".qty-valor");

   const btnMas = card.querySelector(".mas");

   const btnMenos = card.querySelector(".menos");

   const btnAgregar = card.querySelector(".add-cart");



   btnMas.addEventListener("click", ()=>{

       qtyValor.textContent = Number(qtyValor.textContent) + 1;

   });



   btnMenos.addEventListener("click", ()=>{

       if(Number(qtyValor.textContent) > 1){

           qtyValor.textContent = Number(qtyValor.textContent) - 1;

       }

   });



   btnAgregar.addEventListener("click", ()=>{



       const nombre = btnAgregar.dataset.producto;

       const precio = Number(btnAgregar.dataset.precio);

       const imagen = btnAgregar.dataset.imagen;

       const cantidadSeleccionada = Number(qtyValor.textContent);



       const existe = carrito.find(p=>p.nombre===nombre);



       if(existe){

           existe.cantidad += cantidadSeleccionada;

       }else{

           carrito.push({

               nombre,

               precio,

               imagen,

               cantidad: cantidadSeleccionada

           });

       }



       localStorage.setItem("carrito", JSON.stringify(carrito));

       actualizarContador();



       qtyValor.textContent = 1;

   });



});
