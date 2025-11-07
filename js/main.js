let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.getElementById("contenedorProductos");

async function cargarProductos() {
    try {
        const respuesta = await fetch("./data/productos.json");
        const productos = await respuesta.json();
        mostrarProductos(productos);
    } catch (error) {
        console.error("Error al cargar los productos:", error);
    } finally {
        console.log("Carga de productos finalizada");
    }
}

function mostrarProductos(productos) {
    productos.forEach((producto) => {
        const card = document.createElement("div");
        card.classList.add("producto");

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.tipo}" />
            <h3>${producto.tipo}</h3>
            <p>${producto.descripcion}</p>
            <p class="precio">$${producto.precio}</p>
            <button class="productoAgregar">Agregar al carrito</button>
        `;

        contenedorProductos.appendChild(card);

        const btnAgregar = card.querySelector(".productoAgregar");
        btnAgregar.addEventListener("click", () => agregarAlCarrito(producto));
    });
}

function agregarAlCarrito(producto) {
    const existe = carrito.find((item) => item.id === producto.id);

    if (existe) {
        existe.cantidad++;
    } else {
        producto.cantidad = 1;
        carrito.push(producto);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    Toastify({
        text: `${producto.tipo} agregado al carrito`,
        duration: 1800,
        gravity: "bottom",
        position: "right",
        className: "mi-toast",
        close: true,
        style: {
            background: "linear-gradient(90deg, #2b8a00, #0f7b00)"
        }
    }).showToast();
}

cargarProductos();
