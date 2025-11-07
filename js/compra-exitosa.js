const detalle = document.getElementById("detalleCompra");
const ultimaCompra = JSON.parse(localStorage.getItem("ultimaCompra")) || [];
const datosCliente = JSON.parse(localStorage.getItem("datosCompra")) || null;

let html = "";

if (datosCliente) {
    html += `
        <p><strong>Datos del comprador:</strong></p>
        <p>Email: ${datosCliente.email}</p>
        <p>Ubicación: ${datosCliente.ubicacion}</p>
        <p>DNI: ${datosCliente.dni}</p>
        <p>Teléfono: ${datosCliente.telefono}</p>
        <hr>
    `;
}

if (ultimaCompra.length === 0) {
    html += "<p>No hay detalles de compra para mostrar.</p>";
} else {
    html += "<h3>Productos:</h3><ul>";
    ultimaCompra.forEach(item => {
        html += `<li>${item.tipo} x ${item.cantidad} — $${item.precio * item.cantidad}</li>`;
    });
    html += "</ul>";
}

detalle.innerHTML = html;

localStorage.removeItem("ultimaCompra");
localStorage.removeItem("datosCompra");
