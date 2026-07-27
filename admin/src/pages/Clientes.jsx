import { useState } from "react";
import Modal from "../components/Modal";

const EMPTY = { nombre: "", telefono: "", email: "", ciudad: "", notas: "" };

export default function Clientes({ store }) {
  const { clientes, addCliente, updateCliente, deleteCliente } = store;
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // null | {mode:"new"|"edit", data}

  const filtered = clientes.filter(
    (c) =>
      c.nombre.toLowerCase().includes(search.toLowerCase()) ||
      (c.telefono || "").includes(search) ||
      (c.email || "").toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => setModal({ mode: "new", data: { ...EMPTY } });
  const openEdit = (c) => setModal({ mode: "edit", data: { ...c } });
  const closeModal = () => setModal(null);

  const handleSave = () => {
    if (!modal.data.nombre.trim()) return alert("El nombre es obligatorio.");
    if (modal.mode === "new") addCliente(modal.data);
    else updateCliente(modal.data.id, modal.data);
    closeModal();
  };

  const handleDelete = (c) => {
    if (confirm(`¿Eliminar a ${c.nombre}?`)) deleteCliente(c.id);
  };

  const set = (field, val) =>
    setModal((m) => ({ ...m, data: { ...m.data, [field]: val } }));

  return (
    <div>
      <div className="page-bar">
        <h1 className="page-title">Clientes</h1>
        <button className="btn-primary" onClick={openNew}>+ Nuevo cliente</button>
      </div>

      <input
        className="search-input"
        placeholder="Buscar por nombre, teléfono o correo…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="empty">No hay clientes{search ? " con ese criterio" : " aún"}.</p>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr><th>Nombre</th><th>Teléfono</th><th>Correo</th><th>Ciudad</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.nombre}</strong></td>
                  <td>{c.telefono || "—"}</td>
                  <td>{c.email || "—"}</td>
                  <td>{c.ciudad || "—"}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-sm" onClick={() => openEdit(c)}>Editar</button>
                      <button className="btn-sm danger" onClick={() => handleDelete(c)}>Eliminar</button>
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
          title={modal.mode === "new" ? "Nuevo cliente" : "Editar cliente"}
          onClose={closeModal}
        >
          <div className="form-grid">
            <label>
              Nombre completo *
              <input value={modal.data.nombre} onChange={(e) => set("nombre", e.target.value)} />
            </label>
            <label>
              Teléfono
              <input value={modal.data.telefono} onChange={(e) => set("telefono", e.target.value)} />
            </label>
            <label>
              Correo electrónico
              <input type="email" value={modal.data.email} onChange={(e) => set("email", e.target.value)} />
            </label>
            <label>
              Ciudad
              <input value={modal.data.ciudad} onChange={(e) => set("ciudad", e.target.value)} />
            </label>
            <label style={{ gridColumn: "1/-1" }}>
              Notas
              <textarea rows={3} value={modal.data.notas} onChange={(e) => set("notas", e.target.value)} />
            </label>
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
