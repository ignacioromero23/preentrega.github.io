import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (productoNuevo) => {
  const carrito = obtenerCarrito();
  const productoExistente = carrito.find((p) => p.id === productoNuevo.id);

  if (productoExistente) {
    productoExistente.cantidad = (productoExistente.cantidad || 1) + 1;
    // 🚀 MENSAJE AJUSTADO
    mostrarMensaje(
      `Se agregó una unidad más de "${productoNuevo.nombre}" exitosamente`
    );
  } else {
    productoNuevo.cantidad = 1;
    carrito.push(productoNuevo);
    // 🚀 MENSAJE AJUSTADO
    mostrarMensaje(
      `Producto "${productoNuevo.nombre}" agregado al carrito exitosamente`
    );
  }

  guardarCarrito(carrito);
  actualizarContador(carrito);
};

export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  // Capturamos el nombre del producto antes de eliminarlo
  const nombreProducto = carrito[indice]?.nombre || "Producto";

  carrito.splice(indice, 1);

  guardarCarrito(carrito);
  actualizarContador(carrito);
  // 🚀 MENSAJE AJUSTADO
  mostrarMensaje(`Producto "${nombreProducto}" eliminado exitosamente`);
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  // 🚀 MENSAJE AJUSTADO
  mostrarMensaje("Carrito vaciado completamente");
};
