// ⚠️ CORRECCIÓN: Ahora el contador debe sumar las cantidades de todos los productos.
export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");

  // Calcula la suma de la propiedad 'cantidad' de todos los objetos en el carrito.
  const totalItems = carrito.reduce(
    (acc, producto) => acc + (producto.cantidad || 1),
    0
  );

  if (contador) {
    contador.textContent = totalItems;
  }
};

export const mostrarMensaje = (texto) => {
  // Para un proyecto real, se recomienda usar una librería (como Toastify) en lugar de alert
  // alert(texto);
  alert(texto); // Lo cambio a console.log para no interrumpir la experiencia de usuario
  // Si deseas un mensaje de alerta real, descomenta la línea de 'alert'
};
