import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Cotizaciones from "./pages/Cotizaciones";
import Pedidos from "./pages/Pedidos";
import { useStore } from "./store";
import "./app.css";

function App() {
  const store = useStore();

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard store={store} />} />
          <Route path="/clientes" element={<Clientes store={store} />} />
          <Route path="/cotizaciones" element={<Cotizaciones store={store} />} />
          <Route path="/pedidos" element={<Pedidos store={store} />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
