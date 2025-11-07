function normalizarRutaImagen(path) {
    if (!path) return "";
    if (path.startsWith("./")) return path.replace("./", "../");
    if (path.startsWith("img/")) return `../${path}`;
    return path;
}

let compra = JSON.parse(localStorage.getItem("compraFinal")) || JSON.parse(localStorage.getItem("carrito")) || [];

const resumenCarrito = document.getElementById("resumenCarrito");
const totalCheckout = document.getElementById("totalCheckout");
const form = document.getElementById("checkoutForm");

function cargarResumen() {
    resumenCarrito.innerHTML = "";
    let total = 0;

    if (!compra || compra.length === 0) {
        resumenCarrito.innerHTML = "<p>No hay productos en el resumen.</p>";
        totalCheckout.textContent = "$0";
        return;
    }

    compra.forEach(item => {
        const rutaImg = normalizarRutaImagen(item.imagen || item.imagenPath || item.img);

        const div = document.createElement("div");
        div.classList.add("resumen-item");

        div.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px;">
                <img src="${rutaImg}" alt="${item.tipo}" class="resumen-img">
                <div>
                    <strong>${item.tipo}</strong>
                    <div>Cantidad: ${item.cantidad || 1}</div>
                </div>
            </div>
            <div>$${ (item.precio || 0) * (item.cantidad || 1) }</div>
        `;

        resumenCarrito.appendChild(div);
        total += (item.precio || 0) * (item.cantidad || 1);
    });

    totalCheckout.textContent = `$${total}`;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const dni = document.getElementById("dni").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    if (!email || !direccion || !dni || !telefono) {
        Swal.fire({
            icon: "error",
            title: "Faltan datos",
            text: "Completa todos los campos para continuar."
        });
        return;
    }

    Swal.fire({
        title: "Confirmar compra",
        html: `Se procesará el pago por <strong>${totalCheckout.textContent}</strong>.`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí, confirmar",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {
            const datosCliente = { email, direccion, dni, telefono, fecha: new Date().toISOString() };
            localStorage.setItem("datosCompra", JSON.stringify(datosCliente));

            Swal.fire({
                icon: "success",
                title: "Compra realizada con éxito",
                text: "Gracias por tu compra. Te llevamos a la página de confirmación...",
                timer: 1600,
                showConfirmButton: false
            }).then(() => {
                localStorage.setItem("ultimaCompra", JSON.stringify(compra));
                localStorage.removeItem("carrito");
                localStorage.removeItem("compraFinal");

                window.location.href = "compra-exitosa.html";
            });
        }
    });
});

cargarResumen();
