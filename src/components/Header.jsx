import { useEffect, useState } from "react";
import Cambio from "./Cambio";
import Carrito from "./Carrito";

function Header({
  cambiarPagina,
  paginaActual,
  carrito,
  aumentar,
  disminuir,
  eliminar,
  total,
  finalizarCompra,
  mensajeCompra,
  enlaceWhatsApp,
  cliente,
  cambiarDatos,
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cantidadProductos = carrito.reduce(
    (cantidad, item) => cantidad + item.cantidad,
    0
  );

  useEffect(() => {
    if (!menuAbierto) return undefined;

    function cerrarConEscape(evento) {
      if (evento.key === "Escape") setMenuAbierto(false);
    }

    window.addEventListener("keydown", cerrarConEscape);
    return () => window.removeEventListener("keydown", cerrarConEscape);
  }, [menuAbierto]);

  return (
    <>
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">✿</span>
          <div>
            <h1>EL LIRIO</h1>
            <p>La tiendita de tu barrio</p>
          </div>
        </div>

        <div className="header-actions">
          <Cambio
            cambiarPagina={cambiarPagina}
            paginaActual={paginaActual}
          />

          <button
            className="menu-toggle"
            type="button"
            aria-label={`Abrir carrito. ${cantidadProductos} productos`}
            title="Abrir carrito"
            aria-expanded={menuAbierto}
            aria-controls="side-menu"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
          >
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-count" aria-hidden="true">{cantidadProductos}</span>
          </button>
        </div>
      </header>

      {menuAbierto && (
        <>
          <button
            className="cart-backdrop"
            type="button"
            aria-label="Cerrar carrito"
            onClick={() => setMenuAbierto(false)}
          />
          <aside
            id="side-menu"
            className="side-menu"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <Carrito
              carrito={carrito}
              aumentar={aumentar}
              disminuir={disminuir}
              eliminar={eliminar}
              total={total}
              cerrar={() => setMenuAbierto(false)}
              finalizarCompra={finalizarCompra}
              mensajeCompra={mensajeCompra}
              enlaceWhatsApp={enlaceWhatsApp}
              cliente={cliente}
              cambiarDatos={cambiarDatos}
            />
          </aside>
        </>
      )}
    </>
  );
}

export default Header;