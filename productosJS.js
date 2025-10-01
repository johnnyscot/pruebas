let cart = [];

// Agregar producto al carrito
function agregarAlCarrito(nombre, precio) {
  cart.push({ nombre, precio });
  actualizarCarrito();
  // ❌ Antes aquí estaba mostrarCarrito();
  // Ahora solo actualiza, no interrumpe al cliente
}

// Actualizar carrito en el modal
function actualizarCarrito() {
  const lista = document.getElementById("carrito-lista");
  const totalElement = document.getElementById("carrito-total");
  lista.innerHTML = "";

  let total = 0;
  cart.forEach((item, index) => {
    total += item.precio;

    const li = document.createElement("li");
    li.className = "carrito-item";
    li.innerHTML = `
      <div class="item-info">
        <span class="item-nombre">${escapeHtml(item.nombre)}</span>
        <span class="item-precio">RD$${item.precio}</span>
      </div>
      <button class="btn-remove" data-index="${index}" aria-label="Eliminar ${escapeHtml(item.nombre)}">
        <i class="fi fi-rr-trash"></i>
      </button>
    `;
    lista.appendChild(li);
  });

  totalElement.textContent = `Total: RD$${total}`;

  // Actualizar badge del carrito
  const badge = document.getElementById("cart-badge");
  if (badge) badge.textContent = cart.length;

  // Eventos para eliminar productos
  document.querySelectorAll(".btn-remove").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.currentTarget.getAttribute("data-index");
      eliminarDelCarrito(index);
    });
  });
}

// Eliminar producto
function eliminarDelCarrito(index) {
  cart.splice(index, 1);
  actualizarCarrito();
}

// Mostrar carrito
function mostrarCarrito() {
  const carrito = document.getElementById("carrito-modal");
  carrito.classList.add("activo");
}

// Ocultar carrito
function ocultarCarrito() {
  const carrito = document.getElementById("carrito-modal");
  carrito.classList.remove("activo");
}

// Cerrar carrito al hacer click fuera
window.addEventListener("click", (e) => {
  const carrito = document.getElementById("carrito-modal");
  if (e.target === carrito) {
    ocultarCarrito();
  }
});

// Enviar pedido por WhatsApp
function sendWhatsApp() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  let total = cart.reduce((sum, item) => sum + item.precio, 0);
  let message = "Hola, quiero ordenar:\n";
  cart.forEach(item => {
    message += `- ${item.nombre} RD$${item.precio}\n`;
  });
  message += `Total: RD$${total}`;

  let phone = "18291234567"; // <-- cámbialo a tu número
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Seguridad contra inyección
function escapeHtml(text) {
  let div = document.createElement("div");
  div.innerText = text;
  return div.innerHTML;
}

// Mostrar solo categoría seleccionada
function mostrarCategoria(categoria) {
  document.querySelectorAll(".categoria").forEach(cat => {
    cat.style.display = "none";
  });

  if (categoria) {
    document.getElementById(categoria).style.display = "grid"; // grid para productos
  }
}
