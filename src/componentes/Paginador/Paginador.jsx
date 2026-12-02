import Pagination from "react-bootstrap/Pagination";

export function Paginador({ paginaActual, totalPaginas, alCambiarPagina }) {
  // Si entra todo en una página no hace falta mostrarlo
  if (totalPaginas <= 1) {
    return null;
  }

  // Armamos un botón por cada página: [1, 2, 3...]
  const numeros = [];
  for (let i = 1; i <= totalPaginas; i++) {
    numeros.push(i);
  }

  return (
    <Pagination className="justify-content-center mt-4">
      <Pagination.Prev
        disabled={paginaActual === 1}
        onClick={() => alCambiarPagina(paginaActual - 1)}
      />
      {numeros.map((numero) => (
        <Pagination.Item
          key={numero}
          active={numero === paginaActual}
          onClick={() => alCambiarPagina(numero)}
        >
          {numero}
        </Pagination.Item>
      ))}
      <Pagination.Next
        disabled={paginaActual === totalPaginas}
        onClick={() => alCambiarPagina(paginaActual + 1)}
      />
    </Pagination>
  );
}
