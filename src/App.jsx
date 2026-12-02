import { Routes, Route } from "react-router-dom";
import { Layout } from "./componentes/Layout/Layout.jsx";
import { ItemListContainer } from "./componentes/ItemListContainer/ItemListContainer.jsx";
import { ItemDetailContainer } from "./componentes/ItemDetailContainer/ItemDetailContainer.jsx";
import { RutaProtegida } from "./componentes/RutaProtegida/RutaProtegida.jsx";
import { Inicio } from "./paginas/Inicio.jsx";
import { Carrito } from "./paginas/Carrito.jsx";
import { Login } from "./paginas/Login.jsx";
import { Registro } from "./paginas/Registro.jsx";
import { Perfil } from "./paginas/Perfil.jsx";
import { Admin } from "./paginas/Admin.jsx";
import { NoEncontrada } from "./paginas/NoEncontrada.jsx";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ItemListContainer mensaje="Nuestros productos" />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route
          path="/perfil"
          element={
            <RutaProtegida>
              <Perfil />
            </RutaProtegida>
          }
        />
        <Route
          path="/admin"
          element={
            <RutaProtegida>
              <Admin />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </Layout>
  );
}

export default App;
