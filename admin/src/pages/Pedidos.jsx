import { useState } from "react";
import Modal from "../components/Modal";
import Badge from "../components/Badge";
import { MXN, ESTADO_PED } from "../store";

const EMPTY = {
  clienteId: "", clienteNombre: "", descripcion: "", total: "",
  estado: "pendiente", fechaEntrega: "", notas: "",
};

export default function Pedidos({ store }) {
  const { pedidos, addPedido, updatePedido, deletePedido, clientes, cotizaciones } = store;
  const [search, setSearch] = useState("");
  const [filterEstado, setFilterEstado] = useState("all");
  const [modal, setModal] = useState(null);

  const filtered = pedidos.filter((p) => {
    const matchQ =
      p.folio.toLowerCase().includes(search.toLowerCase()) ||
      (p.clienteNombre || "").toLowerCase().includes(search.toLowerCase());
    const matchE = filterEstado === "all" || p.estado === filterEstado;
    return matchQ && matchE;
  });

  const openNew = () => setModal({ mode: "new", data: { ...EMPTY } });
  const openEdit = (p) => setModal({ mode: "edit", data: { ...p } });
  const closeModal = () => setModal(null);

  const setField = (f, v) =>
    setModal((m) => ({ ...m, data: { ...m.data, [f]: v } }));

  const selectCliente = (id) => {
    const cl = clientes.find((c) => c.id === id);
    setField("clienteId", id);
    setField("clienteNombre", cl ? cl.nombre : "");
  };

  const fromCot = (cotId) => {
    const cot = cotizaciones.find((c) => c.id === cotId);
    if (!cot) return;
    setModal((m) => ({
      ...m,
      data: {
        ...m.data,
        clienteId: cot.clienteId || "",
        clienteNombre: cot.clienteNombre || "",
        descripcion: (cot.items || [])
          .map((it) => `${it.nombre} × ${it.qty} ${it.unidad}`)
          .join(", "),
        total: String(cot.total || ""),
        cotizacionFolio: cot.folio,
      },
    }));
  };

  const handleSave = () => {
    if (!modal.data.clienteNombre.trim()) return alert("Indica el nombre del cliente.");
    const data = { ...modal.data, total: parseFloat(modal.data.total) || 0 };
    if (modal.mode === "new") addPedido(data);
    else updatePedido(data.id, data);
    closeModal();
  };

  const handleDelete = (p) => {
    if (confirm(`¿Eliminar ${p.folio}?`)) deletePedido(p.id);
  };

  const changeEstado = (id, estado) => updatePedido(id, { estado });

  const ESTADOS_ORDER = Object.keys(ESTADO_PED);

  return (
    <div>
      <div className="page-bar">
        <h1 className="page-title">Pedidos</h1>
        <button className="btn-primary" onClick={openNew}>+ Nuevo pedido</button>
      </div>

      {/* Kanban summary chips */}
      <div className="kanban-chips">
        {Object.entries(ESTADO_PED).map(([k, v]) => {
          const count = pedidos.filter((p) => p.estado === k).length;
          return (
            <button
              key={k}
              className={`kanban-chip ${filterEstado === k ? "active" : ""}`}
              style={{ "--chip-color": v.color }}
              onClick={() => setFilterEstado(filterEstado === k ? "all" : k)}
            >
              <span className="chip-dot" />
              {v.label} <strong>{count}</strong>
            </button>
          );
        })}
      </div>

      <input
        className="search-input"
        placeholder="Buscar folio o cliente…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="empty">Sin pedidos{search ? " con ese criterio" : " aún"}.</p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Folio</th><th>Cliente</th><th>Descripción</th>
                <th>Total</th><th>Estado</th><th>Entrega</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td><code>{p.folio}</code></td>
                  <td>{p.clienteNombre || "—"}</td>
                  <td style={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {p.descripcion || "—"}
                  </td>
                  <td>{MXN.format(p.total || 0)}</td>
                  <td>
                    <select
                      value={p.estado}
                      onChange={(e) => changeEstado(p.id, e.target.value)}
                      style={{ fontSize: ".8rem", padding: "2px 6px", borderRadius: 6 }}
                    >
                      {ESTADOS_ORDER.map((k) => (
                        <option key={k} value={k}>{ESTADO_PED[k].label}</option>
                      ))}
                    </select>
                  </td>
                  <td>{p.fechaEntrega ? new Date(p.fechaEntrega + "T12:00:00").toLocaleDateString("es-MX") : "—"}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-sm" onClick={() => openEdit(p)}>Editar</button>
                      <button className="btn-sm danger" onClick={() => handleDelete(p)}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <Modal
          title={modal.mode === "new" ? "Nuevo pedido" : `Editar ${modal.data.folio}`}
          onClose={closeModal}
          wide
        >
          <div className="cot-form">
            <div className="form-section">
              <h4>Cliente</h4>
              <div className="form-grid">
                <label>
                  Cliente registrado
                  <select value={modal.data.clienteId} onChange={(e) => selectCliente(e.target.value)}>
                    <option value="">— Sin cliente registrado —</option>
                    {clientes.map((cl) => (
                      <option key={cl.id} value={cl.id}>{cl.nombre}</option>
                    ))}
                  </select>
                </label>
                <label>
                  O escribir nombre *
                  <input
                    value={modal.data.clienteNombre}
                    onChange={(e) => setField("clienteNombre", e.target.value)}
                  />
                </label>
              </div>
            </div>

            {cotizaciones.length > 0 && (
              <div className="form-section">
                <h4>Importar desde cotización</h4>
                <select onChange={(e) => fromCot(e.target.value)} defaultValue="">
                  <option value="">— Seleccionar cotización —</option>
                  {cotizaciones.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.folio} · {c.clienteNombre} · {MXN.format(c.total || 0)}
                    </option>
                  ))}
                </select>
                {modal.data.cotizacionFolio && (
                  <small style={{ color: "var(--accent)", marginTop: 4, display: "block" }}>
                    Importado de {modal.data.cotizacionFolio}
                  </small>
                )}
              </div>
            )}

            <div className="form-section">
              <h4>Detalle del pedido</h4>
              <div className="form-grid">
                <label style={{ gridColumn: "1/-1" }}>
                  Descripción
                  <textarea
                    rows={3}
                    value={modal.data.descripcion || ""}
                    onChange={(e) => setField("descripcion", e.target.value)}
                  />
                </label>
                <label>
                  Total ($MXN)
                  <input
                    type="number"
                    value={modal.data.total}
                    onChange={(e) => setField("total", e.target.value)}
                  />
                </label>
                <label>
                  Fecha de entrega estimada
                  <input
                    type="date"
                    value={modal.data.fechaEntrega || ""}
                    onChange={(e) => setField("fechaEntrega", e.target.value)}
                  />
                </label>
                <label>
                  Estado
                  <select value={modal.data.estado} onChange={(e) => setField("estado", e.target.value)}>
                    {Object.entries(ESTADO_PED).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Notas internas
                  <textarea
                    rows={2}
                    value={modal.data.notas || ""}
                    onChange={(e) => setField("notas", e.target.value)}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn-ghost" onClick={closeModal}>Cancelar</button>
            <button className="btn-primary" onClick={handleSave}>Guardar</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
