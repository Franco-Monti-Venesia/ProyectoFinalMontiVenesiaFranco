let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorCarrito = document.getElementById("contenedorCarrito");

function mostrarCarrito() {
    contenedorCarrito.innerHTML = "";

    if (!carrito || carrito.length === 0) {
        contenedorCarrito.innerHTML = `<h2>Tu carrito está vacío 🛒</h2>`;
        const oldTotal = document.querySelector(".total-carrito");
        if (oldTotal) oldTotal.remove();
        return;
    }

    carrito.forEach((producto, index) => {
        const card = document.createElement("div");
        card.classList.add("item-carrito");

        const rutaImagen = (typeof producto.imagen === "string" && producto.imagen.startsWith("./"))
            ? producto.imagen.replace("./", "../")
            : producto.imagen;

        if (!producto.cantidad) producto.cantidad = 1;

        card.innerHTML = `
            <img src="${rutaImagen}" alt="${producto.tipo}" class="img-carrito">
            <div class="carrito-info">
                <h3>${producto.tipo}</h3>
                <p>Precio unidad: $${producto.precio}</p>

                <div class="acciones">
                    <button class="restar"> - </button>
                    <span class="cantidad">${producto.cantidad}</span>
                    <button class="sumar"> + </button>
                </div>

                <button class="productoAgregar eliminar">Eliminar</button>
            </div>
        `;

        contenedorCarrito.appendChild(card);

        const btnSumar = card.querySelector(".sumar");
        const btnRestar = card.querySelector(".restar");
        const btnEliminar = card.querySelector(".eliminar");

        btnSumar.addEventListener("click", () => aumentarCantidad(index));
        btnRestar.addEventListener("click", () => reducirCantidad(index));
        btnEliminar.addEventListener("click", () => eliminarProducto(index));
    });

    mostrarTotal();
}

function mostrarTotal() {
    const old = document.querySelector(".total-carrito");
    if (old) old.remove();

    let total = carrito.reduce((acc, prod) => acc + (prod.precio * (prod.cantidad || 1)), 0);

    const totalContainer = document.createElement("div");
    totalContainer.classList.add("total-carrito");

    totalContainer.innerHTML = `
        <h2>Total: $${total}</h2>
        <div class="acciones-final">
            <button id="vaciarCarrito" class="productoAgregar btn-vaciar">Vaciar carrito</button>
            <button id="finalizarCompra" class="productoAgregar btn-finalizar">Finalizar compra</button>
        </div>
    `;

    document.body.appendChild(totalContainer);

    document.getElementById("vaciarCarrito").addEventListener("click", vaciarCarrito);
    document.getElementById("finalizarCompra").addEventListener("click", finalizarCompra);
}

function aumentarCantidad(index) {
    carrito[index].cantidad = (carrito[index].cantidad || 1) + 1;
    actualizarCarrito();

    Toastify({
        text: "Cantidad aumentada",
        duration: 1200,
        gravity: "bottom",
        position: "right",
        className: "mi-toast",
        style: { background: "linear-gradient(90deg,#ff7b00,#ff9b33)" }
    }).showToast();
}

function reducirCantidad(index) {
    if ((carrito[index].cantidad || 1) > 1) {
        carrito[index].cantidad--;
        actualizarCarrito();

        Toastify({
            text: "Cantidad reducida",
            duration: 1200,
            gravity: "bottom",
            position: "right",
            className: "mi-toast",
            style: { background: "linear-gradient(90deg,#ff7b00,#ff9b33)" }
        }).showToast();
    }
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    actualizarCarrito();

    Toastify({
        text: "Producto eliminado",
        duration: 1200,
        gravity: "bottom",
        position: "right",
        className: "mi-toast",
        style: { background: "linear-gradient(90deg,#e63946,#ff4d5b)" }
    }).showToast();
}

function vaciarCarrito() {
    Swal.fire({
        title: "¿Seguro?",
        text: "Esto eliminará todos los productos del carrito",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Sí, vaciar",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {
            carrito = [];
            actualizarCarrito();
            Swal.fire("Carrito vacío", "Se eliminaron todos los productos", "success");
        }
    });
}

function finalizarCompra() {
    if (!carrito || carrito.length === 0) {
        Swal.fire("Carrito vacío", "No hay productos para comprar", "error");
        return;
    }

    localStorage.setItem("compraFinal", JSON.stringify(carrito));

    window.location.href = "checkout.html";
}

function actualizarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

mostrarCarrito();
