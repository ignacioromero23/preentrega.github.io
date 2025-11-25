// index.js corregido

import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

// Función para crear y renderizar las tarjetas de productos
const renderizarProductos = (productos, contenedor, agregarFuncion) => {
  productos.forEach((producto) => {
    const article = document.createElement("article");
    article.classList.add("tarjeta-producto");

    const img = document.createElement("img");
    // La fuente de la imagen debe ser correcta respecto al index.html
    img.src = producto.imagen;
    img.alt = producto.alt || producto.nombre;

    const h3 = document.createElement("h3");
    h3.textContent = producto.nombre;

    const pDescripcion = document.createElement("p");
    pDescripcion.classList.add("descripcion-producto");
    pDescripcion.textContent = producto.descripcion;

    const pPrecio = document.createElement("p");
    pPrecio.classList.add("precio-producto");
    // Formatear el precio puede ser útil, pero mantengo tu formato original por ahora
    pPrecio.textContent = `$${producto.precio}`;

    const button = document.createElement("button");
    button.classList.add("btn-carrito");
    button.textContent = " Agregar al carrito";

    button.addEventListener("click", () => {
      agregarFuncion(producto); // Usamos la función pasada como argumento
    });

    const icon = document.createElement("i");
    icon.classList.add("fas", "fa-cart-plus");

    button.prepend(icon);

    article.appendChild(img);
    article.appendChild(h3);
    article.appendChild(pPrecio);
    article.appendChild(pDescripcion);
    article.appendChild(button);

    contenedor.appendChild(article);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const contenedorTarjetas = document.getElementById("productos-container");

  // 1. Inicializar el carrito y contador de la UI
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  // 2. Cargar los productos desde el JSON
  fetch("./data/productos.json")
    .then((res) => {
      if (!res.ok) {
        // Mejor manejo de errores
        throw new Error(`Error al cargar el JSON. Estado HTTP: ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      // 3. Renderizar los productos cargados
      renderizarProductos(data, contenedorTarjetas, agregarAlCarrito);
    })
    .catch((error) => {
      // Manejo de errores en caso de fallo en la carga del JSON
      console.error("Hubo un problema con la operación fetch:", error);
      // Opcional: mostrar un mensaje de error al usuario
      contenedorTarjetas.textContent =
        "Lo sentimos, no pudimos cargar los productos en este momento.";
    });

  // Nota: Se ha eliminado el código duplicado que usaba la lista 'productos' importada.
});
