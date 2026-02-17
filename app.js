precio = 400000;

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;

const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");

let cantidad = 0;

function actualizarTotal() {
    const total = cantidad * precio;
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = total;
}

function aumentarCantidad() {
    cantidad++;
    actualizarTotal();
}

function disminuirCantidad() {
    if (cantidad > 0) {
        cantidad--;
        actualizarTotal();
    }
}
