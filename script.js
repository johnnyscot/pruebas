let cart = [];

// ---- MOSTRAR SECCIONES ----
function mostrarSeccion(id) {
  document.querySelectorAll(".seccion").forEach(sec => sec.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");

  // cerrar submenú si cambio de sección
  document.getElementById("submenu-categorias").classList.remove("activo");
}

// ---- MOSTRAR CATEGORÍA ----
function mostrarCategoria(categoria) {
  mostrarSeccion("categorias"); // aseguro estar en sección categorías

  const categorias = document.querySelectorAll(".categoria");
  categorias.forEach(cat => {
    if (cat.dataset.categoria === categoria) {
      cat.style.display = "block";
    } else {
      cat.style.display = "none";
    }
  });

  // cerrar submenú después de elegir
  document.getElementById("submenu-categorias").classList.remove("activo");
}

// ---- CARRITO ----
function agregarAlCarrito(nombre, precio) {
  cart.push({ nombre, precio });
  actualizarCarrito();
  abrirCarrito();
}

function actualizarCarrito() {
  const lista = document.getElementById("carrito-lista");
  const totalElement = document.getElementById("carrito-total");
  lista.innerHTML = "";

  let total = 0;
  cart.forEach(item => {
    total += item.precio;
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - RD$${item.precio}`;
    lista.appendChild(li);
  });

  totalElement.textContent = `Total: RD$${total}`;
}

function sendWhatsApp() {
  let total = cart.reduce((sum, item) => sum + item.precio, 0);
  let message = "Hola, quiero ordenar:\n";
  cart.forEach(item => {
    message += `- ${item.nombre} RD$${item.precio}\n`;
  });
  message += `Total: RD$${total}`;

  let phone = "18291234567"; // <-- cambia a tu número con código de país
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function abrirCarrito() {
  const modal = document.getElementById("carrito-modal");
  modal.classList.add("activo");

  // cerrar al hacer click fuera
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      cerrarCarrito();
    }
  });
}

function cerrarCarrito() {
  document.getElementById("carrito-modal").classList.remove("activo");
}

// ---- SUBMENÚ DE CATEGORÍAS ----
function toggleSubmenu() {
  const submenu = document.getElementById("submenu-categorias");
  submenu.classList.toggle("activo");
}

// ---- INICIO AUTOMÁTICO ----
document.addEventListener("DOMContentLoaded", () => {
  mostrarSeccion("inicio");
});
