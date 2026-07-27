import { MXN, ESTADO_COT, ESTADO_PED } from "../store";
import Badge from "../components/Badge";
import { Link } from "react-router-dom";

export default function Dashboard({ store }) {
  const { clientes, cotizaciones, pedidos } = store;

  const totalCotMes = cotizaciones
    .filter((c) => {
      const d = new Date(c.creadoEn);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((s, c) => s + (c.total || 0), 0);

  const pedidosActivos = pedidos.filter(
    (p) => !["entregado", "pagado", "cancelado"].includes(p.estado)
  ).length;

  const ingresosPedidos = pedidos
    .filter((p) => p.estado === "pagado")
    .reduce((s, p) => s + (p.total || 0), 0);

  const recentCots = cotizaciones.slice(0, 5);
  const recentPeds = pedidos.slice(0, 5);

  return (
    <div>
      <h1 className="page-title">Panel principal</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Clientes</div>
          <div className="stat-value">{clientes.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Cotizaciones este mes</div>
          <div className="stat-value">{MXN.format(totalCotMes)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pedidos activos</div>
          <div className="stat-value">{pedidosActivos}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Ingresos cobrados</div>
          <div className="stat-value">{MXN.format(ingresosPedidos)}</div>
        </div>
      </div>

      <div className="dash-grid">
        <div className="card">
          <div className="card-header">
            <h2>Últimas cotizaciones</h2>
            <Link to="/cotizaciones" className="link-sm">Ver todas →</Link>
          </div>
          {recentCots.length === 0 ? (
            <p className="empty">Sin cotizaciones aún.</p>
          ) : (
            <table className="table">
              <thead>
                <tr><th>Folio</th><th>Cliente</th><th>Total</th><th>Estado</th></tr>
              </thead>
              <tbody>
                {recentCots.map((c) => (
                  <tr key={c.id}>
                    <td><code>{c.folio}</code></td>
                    <td>{c.clienteNombre || "—"}</td>
                    <td>{MXN.format(c.total || 0)}</td>
                    <td><Badge {...ESTADO_COT[c.estado]} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Pedidos en curso</h2>
            <Link to="/pedidos" className="link-sm">Ver todos →</Link>
          </div>
          {recentPeds.length === 0 ? (
            <p className="empty">Sin pedidos aún.</p>
          ) : (
            <table className="table">
              <thead>
                <tr><th>Folio</th><th>Cliente</th><th>Total</th><th>Estado</th></tr>
              </thead>
              <tbody>
                {recentPeds.map((p) => (
                  <tr key={p.id}>
                    <td><code>{p.folio}</code></td>
                    <td>{p.clienteNombre || "—"}</td>
                    <td>{MXN.format(p.total || 0)}</td>
                    <td><Badge {...ESTADO_PED[p.estado]} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
