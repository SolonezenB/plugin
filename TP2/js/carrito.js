// Agregar producto al carrito
function agregarAlCarrito(nombre, precio) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const existente = carrito.find(item => item.nombre === nombre);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert(`${nombre} agregado al carrito.`);
}

// Mostrar carrito
function mostrarCarrito() {
  const contenedor = document.getElementById("carrito-contenido");
  if (!contenedor) return;

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  let html = "<table><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>";
  let total = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    html += `<tr>
      <td>${item.nombre}</td>
      <td>$${item.precio}</td>
      <td>${item.cantidad}</td>
      <td>$${subtotal}</td>
    </tr>`;
  });

  html += `<tr><td colspan="3"><strong>Total</strong></td><td><strong>$${total}</strong></td></tr></table>`;
  contenedor.innerHTML = html;
}

// Vaciar carrito
function vaciarCarrito() {
  localStorage.removeItem("carrito");
  mostrarCarrito();
}

// Ir a comprar
function irACompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  localStorage.setItem("productosCompra", JSON.stringify(carrito));
  window.location.href = "comprar.html";
}

// Eventos en carrito.html
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("carrito-contenido")) {
    mostrarCarrito();
  }

  const btnVaciar = document.getElementById("btn-vaciar");
  if (btnVaciar) btnVaciar.addEventListener("click", vaciarCarrito);

  const btnComprar = document.getElementById("btn-comprar");
  if (btnComprar) btnComprar.addEventListener("click", irACompra);
});

