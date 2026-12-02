import { ToastContainer } from "react-toastify";
import Header from "../Header/Header";
import { NavBar } from "../NavBar/NavBar";
import Footer from "../Footer/Footer";

// Todo lo que pongamos dentro de <Layout> en App.jsx será el "children".
export function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <NavBar />
      <main>{children}</main>
      <Footer />
      {/* Acá aparecen los avisos de react-toastify */}
      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  );
}
