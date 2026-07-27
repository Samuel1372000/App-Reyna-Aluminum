import { useState } from "react";
import Modal from "../components/Modal";
import Badge from "../components/Badge";
import { PRODUCTOS, MXN, ESTADO_COT } from "../store";

const WHATSAPP = "5210000000000";

function buildWAText(cot) {
  const lines = [
    `*Cotización ${cot.folio} — Reyna Aluminum*`,
    ``,
    `*Cliente:* ${cot.clienteNombre || "—"}`,
    ``,
    `*Productos:*`,
    ...(cot.items || []).map(
      (it) => `• ${it.nombre} × ${it.qty} ${it.unidad} = ${MXN.format(it.precio * it.qty)}`
    ),
    ``,
    `*Total estimado: ${MXN.format(cot.total || 0)}*`,
    cot.notas ? `\n*Notas:* ${cot.notas}` : null,
    ``,
    `Contacto: hola@reynaaluminum.com`,
  ]
    .filter((l) => l !== null)
    .join("\n");
  return encodeURIComponent(lines);
}

const EMPTY_FORM = { clienteId: "", clienteNombre: "", notas: "", items: [] };

export default function Cotizaciones({ store }) {
  const { cotizaciones, addCotizacion, updateCotizacion, deleteCotizacion, clientes } = store;
  const [search, setSearch] = useState("");
  const [filterEstado, setFilterEstado] = useState("all");
  const [modal, setModal] = useState(null); // {mode, data}
  const [prodQ, setProdQ] = useState(""); // product search in modal

  const filtered = cotizaciones.filter((c) => {
    const matchQ =
      c.folio.toLowerCase().includes(search.toLowerCase()) ||
      (c.clienteNombre || "").toLowerCase().includes(search.toLowerCase());
    const matchE = filterEstado === "all" || c.estado === filterEstado;
    return matchQ && matchE;
  });

  const openNew = () =>
    setModal({ mode: "new", data: { ...EMPTY_FORM, items: [] } });
  const openEdit = (c) =>
    setModal({ mode: "edit", data: { ...c, items: c.items ? [...c.items] : [] } });
  const closeModal = () => { setModal(null); setProdQ(""); };

  const setField = (f, v) =>
    setModal((m) => ({ ...m, data: { ...m.data, [f]: v } }));

  const selectCliente = (id) => {
    const cl = clientes.find((c) => c.id === id);
    setField("clienteId", id);
    setField("clienteNombre", cl ? cl.nombre : "");
  };

  const addItem = (prod) => {
    setModal((m) => {
      const existing = m.data.items.find((it) => it.prodId === prod.id);
      const items = existing
        ? m.data.items.map((it) =>
            it.prodId === prod.id ? { ...it, qty: it.qty + 1 } : it
          )
        : [
            ...m.data.items,
            { prodId: prod.id, nombre: prod.nombre, precio: prod.precio, unidad: prod.unidad, qty: 1 },
          ];
      return { ...m, data: { ...m.data, items } };
    });
    setProdQ("");
  };

  const changeQty = (prodId, val) => {
    const qty = parseInt(val, 10);
    setModal((m) => ({
      ...m,
      data: {
        ...m.data,
        items: qty <= 0
          ? m.data.items.filter((it) => it.prodId !== prodId)
          : m.data.items.map((it) => (it.prodId === prodId ? { ...it, qty } : it)),
      },
    }));
  };

  const calcTotal = (items) =>
    (items || []).reduce((s, it) => s + it.precio * it.qty, 0);

  const handleSave = (extra = {}) => {
    if (!modal.data.clienteNombre.trim()) return alert("Indica el nombre del cliente.");
    if (!modal.data.items.length) return alert("Agrega al menos un producto.");
    const data = {
      ...modal.data,
      total: calcTotal(modal.data.items),
      ...extra,
    };
    if (modal.mode === "new") addCotizacion(data);
    else updateCotizacion(data.id, data);
    closeModal();
  };

  const handleDelete = (c) => {
    if (confirm(`¿Eliminar ${c.folio}?`)) deleteCotizacion(c.id);
  };

  const prodResults = PRODUCTOS.filter(
    (p) =>
      prodQ.length > 0 &&
      (p.nombre.toLowerCase().includes(prodQ.toLowerCase()) ||
        p.categoria.toLowerCase().includes(prodQ.toLowerCase()))
  ).slice(0, 6);

  return (
    <div>
      <div className="page-bar">
        <h1 className="page-title">Cotizaciones</h1>
        <button className="btn-primary" onClick={openNew}>+ Nueva cotización</button>
      </div>

      <div className="filter-bar">
        <input
          className="search-input"
          placeholder="Buscar folio o cliente…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterEstado} onChange={(e) => setFilterEstado(e.target.value)}>
          <option value="all">Todos los estados</option>
          {Object.entries(ESTADO_COT).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">Sin cotizaciones{search ? " con ese criterio" : " aún"}.</p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr><th>Folio</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Fecha</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td><code>{c.folio}</code></td>
                  <td>{c.clienteNombre || "—"}</td>
                  <td>{MXN.format(c.total || 0)}</td>
                  <td><Badge {...ESTADO_COT[c.estado]} /></td>
                  <td>{new Date(c.creadoEn).toLocaleDateString("es-MX")}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-sm" onClick={() => openEdit(c)}>Ver / editar</button>
                      <a
                        className="btn-sm wa"
                        href={`https://wa.me/${WHATSAPP}?text=${buildWAText(c)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        WA
                      </a>
                      <button className="btn-sm danger" onClick={() => handleDelete(c)}>✕</button>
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
          title={modal.mode === "new" ? "Nueva cotización" : `Editar ${modal.data.folio}`}
          onClose={closeModal}
          wide
        >
          <div className="cot-form">
            {/* Cliente */}
            <div className="form-section">
              <h4>Cliente</h4>
              <div className="form-grid">
                <label>
                  Seleccionar cliente registrado
                  <select
                    value={modal.data.clienteId}
                    onChange={(e) => selectCliente(e.target.value)}
                  >
                    <option value="">— Sin cliente registrado —</option>
                    {clientes.map((cl) => (
                      <option key={cl.id} value={cl.id}>{cl.nombre}</option>
                    ))}
                  </select>
                </label>
                <label>
                  O escribir nombre
                  <input
                    value={modal.data.clienteNombre}
                    placeholder="Nombre del cliente *"
                    onChange={(e) => setField("clienteNombre", e.target.value)}
                  />
                </label>
              </div>
            </div>

            {/* Productos */}
            <div className="form-section">
              <h4>Productos</h4>
              <div className="prod-search-wrap">
                <input
                  value={prodQ}
                  placeholder="Buscar producto para agregar…"
                  onChange={(e) => setProdQ(e.target.value)}
                />
                {prodResults.length > 0 && (
                  <div className="prod-dropdown">
                    {prodResults.map((p) => (
                      <button key={p.id} className="prod-option" onClick={() => addItem(p)}>
                        <span>{p.nombre}</span>
                        <span className="prod-price">{MXN.format(p.precio)}/{p.unidad}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {modal.data.items.length === 0 ? (
                <p className="empty" style={{ marginTop: ".5rem" }}>Sin productos agregados.</p>
              ) : (
                <table className="table" style={{ marginTop: ".5rem" }}>
                  <thead>
                    <tr><th>Producto</th><th>Precio unit.</th><th>Cant.</th><th>Subtotal</th><th></th></tr>
                  </thead>
                  <tbody>
                    {modal.data.items.map((it) => (
                      <tr key={it.prodId}>
                        <td>{it.nombre}</td>
                        <td>{MXN.format(it.precio)}/{it.unidad}</td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            value={it.qty}
                            style={{ width: 60 }}
                            onChange={(e) => changeQty(it.prodId, e.target.value)}
                          />
                        </td>
                        <td>{MXN.format(it.precio * it.qty)}</td>
                        <td>
                          <button className="btn-sm danger" onClick={() => changeQty(it.prodId, 0)}>✕</button>
                        </td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan={3}><strong>Total estimado</strong></td>
                      <td colSpan={2}><strong>{MXN.format(calcTotal(modal.data.items))}</strong></td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            {/* Estado & Notas */}
            <div className="form-section">
              <div className="form-grid">
                <label>
                  Estado
                  <select value={modal.data.estado || "borrador"} onChange={(e) => setField("estado", e.target.value)}>
                    {Object.entries(ESTADO_COT).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Notas internas
                  <textarea rows={2} value={modal.data.notas || ""} onChange={(e) => setField("notas", e.target.value)} />
                </label>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn-ghost" onClick={closeModal}>Cancelar</button>
            <a
              className="btn-wa"
              href={`https://wa.me/${WHATSAPP}?text=${buildWAText({ ...modal.data, total: calcTotal(modal.data.items), folio: modal.data.folio || "NUEVA" })}`}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              📲 Enviar por WA
            </a>
            <button className="btn-primary" onClick={() => handleSave()}>Guardar</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
