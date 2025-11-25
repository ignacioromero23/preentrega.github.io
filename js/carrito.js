import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const calcularTotal = (carrito) => {
  // Usamos parseFloat para asegurar que el precio se maneja como número y sumamos la cantidad
  return carrito.reduce((acumulador, producto) => {
    // Aseguramos que 'cantidad' sea al menos 1 si no está definida
    const cantidad = producto.cantidad || 1;
    return acumulador + parseFloat(producto.precio) * cantidad;
  }, 0);
};

const renderizarTotal = (total) => {
  const totalElemento = document.getElementById("total-carrito");
  if (totalElemento) {
    // Formatear el total a moneda
    totalElemento.textContent = `$${total.toFixed(2)}`;
  }
};

export const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");

  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";
  renderizarTotal(0); // Reiniciar total

  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "No hay productos en el carrito";
    contenedor.appendChild(mensaje);
    return;
  }

  carrito.forEach((producto, indice) => {
    const article = document.createElement("article");
    article.classList.add("tarjeta-producto");

    const img = document.createElement("img");
    // La ruta de la imagen debe ser desde la raíz del proyecto
    img.src = `../${producto.imagen}`;
    img.alt = producto.alt || producto.nombre;

    const h3 = document.createElement("h3");
    h3.textContent = producto.nombre;

    // Mostrar la cantidad
    const pCantidad = document.createElement("p");
    pCantidad.textContent = `Cantidad: ${producto.cantidad}`;

    const pPrecio = document.createElement("p");
    // Mostrar el precio total del ítem (Precio unitario * Cantidad)
    const precioTotalItem = parseFloat(producto.precio) * producto.cantidad;
    pPrecio.textContent = `Subtotal: $${precioTotalItem.toFixed(2)}`;

    const btnEliminar = document.createElement("button");
    // 🚀 CORRECCIÓN APLICADA: Se añade la clase 'btn-carrito'
    btnEliminar.classList.add("btn-carrito", "btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener("click", () => {
      eliminarProducto(indice); // Elimina el producto en ese índice del array
      renderizarCarrito(); // Vuelve a renderizar la lista
    });

    article.appendChild(img);
    article.appendChild(h3);
    article.appendChild(pCantidad);
    article.appendChild(pPrecio);
    article.appendChild(btnEliminar);

    contenedor.appendChild(article);
  });

  // Calcular y mostrar el total
  const totalCompra = calcularTotal(carrito);
  renderizarTotal(totalCompra);

  const btnVaciar = document.createElement("button");
  btnVaciar.classList.add("btn-carrito", "btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar carrito";
  btnVaciar.addEventListener("click", () => {
    vaciarCarrito();
    renderizarCarrito();
  });

  const btnFinalizar = document.createElement("button");
  btnFinalizar.classList.add("btn-carrito", "btn-finalizar-compra");
  btnFinalizar.textContent = "Finalizar compra";
  btnFinalizar.addEventListener("click", () => {
    alert("¡Compra finalizada! Total: $" + totalCompra.toFixed(2));
    vaciarCarrito();
    renderizarCarrito();
  });

  divAcciones.appendChild(btnVaciar);
  divAcciones.appendChild(btnFinalizar); // Agregar botón de finalizar compra
};

document.addEventListener("DOMContentLoaded", renderizarCarrito);
