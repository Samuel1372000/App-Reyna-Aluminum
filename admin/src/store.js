import { useState, useEffect, useCallback } from "react";

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  const set = useCallback((v) => {
    setValue((prev) => {
      const next = typeof v === "function" ? v(prev) : v;
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }, [key]);

  return [value, set];
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function useStore() {
  const [clientes, setClientes] = useLocalStorage("ra_clientes_v1", []);
  const [cotizaciones, setCotizaciones] = useLocalStorage("ra_cotizaciones_v1", []);
  const [pedidos, setPedidos] = useLocalStorage("ra_pedidos_v1", []);

  // --- Clientes ---
  const addCliente = (data) => {
    const c = { id: uid(), creadoEn: new Date().toISOString(), ...data };
    setClientes((prev) => [c, ...prev]);
    return c;
  };
  const updateCliente = (id, data) =>
    setClientes((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  const deleteCliente = (id) =>
    setClientes((prev) => prev.filter((c) => c.id !== id));

  // --- Cotizaciones ---
  const addCotizacion = (data) => {
    const folio = "COT-" + String(cotizaciones.length + 1).padStart(4, "0");
    const c = { id: uid(), folio, estado: "borrador", creadoEn: new Date().toISOString(), ...data };
    setCotizaciones((prev) => [c, ...prev]);
    return c;
  };
  const updateCotizacion = (id, data) =>
    setCotizaciones((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  const deleteCotizacion = (id) =>
    setCotizaciones((prev) => prev.filter((c) => c.id !== id));

  // --- Pedidos ---
  const addPedido = (data) => {
    const folio = "PED-" + String(pedidos.length + 1).padStart(4, "0");
    const p = { id: uid(), folio, estado: "pendiente", creadoEn: new Date().toISOString(), ...data };
    setPedidos((prev) => [p, ...prev]);
    return p;
  };
  const updatePedido = (id, data) =>
    setPedidos((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
  const deletePedido = (id) =>
    setPedidos((prev) => prev.filter((p) => p.id !== id));

  return {
    clientes, addCliente, updateCliente, deleteCliente,
    cotizaciones, addCotizacion, updateCotizacion, deleteCotizacion,
    pedidos, addPedido, updatePedido, deletePedido,
  };
}

export const PRODUCTOS = [
  { id: "v-corr-2",  categoria: "ventanas",    nombre: "Ventana corrediza 2 hojas",      precio: 2850, unidad: "m²" },
  { id: "v-proy",    categoria: "ventanas",    nombre: "Ventana proyectante",             precio: 3100, unidad: "m²" },
  { id: "v-fija",    categoria: "ventanas",    nombre: "Ventana fija panorámica",         precio: 2400, unidad: "m²" },
  { id: "v-abat",    categoria: "ventanas",    nombre: "Ventana abatible",                precio: 3300, unidad: "m²" },
  { id: "p-entrada", categoria: "puertas",     nombre: "Puerta de entrada reforzada",     precio: 8500, unidad: "pza" },
  { id: "p-corr",    categoria: "puertas",     nombre: "Puerta corrediza de cristal",     precio: 6900, unidad: "pza" },
  { id: "p-pleg",    categoria: "puertas",     nombre: "Puerta plegable 4 hojas",         precio: 12500, unidad: "pza" },
  { id: "p-int",     categoria: "puertas",     nombre: "Puerta interior residencial",     precio: 4200, unidad: "pza" },
  { id: "c-esquina", categoria: "canceles",    nombre: "Cancel de baño esquinero",        precio: 7200, unidad: "pza" },
  { id: "c-frontal", categoria: "canceles",    nombre: "Cancel de baño frontal",          precio: 6500, unidad: "pza" },
  { id: "c-niv",     categoria: "canceles",    nombre: "Cancel con panel fijo",           precio: 5500, unidad: "pza" },
  { id: "e-domo",    categoria: "estructuras", nombre: "Domo de policarbonato",           precio: 1850, unidad: "m²" },
  { id: "e-perg",    categoria: "estructuras", nombre: "Pérgola de aluminio",             precio: 3600, unidad: "m²" },
  { id: "e-techo",   categoria: "estructuras", nombre: "Techo translúcido",               precio: 2100, unidad: "m²" },
  { id: "e-mamp",    categoria: "estructuras", nombre: "Mampara divisoria",               precio: 2950, unidad: "m²" },
];

export const MXN = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

export const ESTADO_COT = {
  borrador:  { label: "Borrador",  color: "#6b7280" },
  enviada:   { label: "Enviada",   color: "#3b82f6" },
  aceptada:  { label: "Aceptada",  color: "#10b981" },
  rechazada: { label: "Rechazada", color: "#ef4444" },
};

export const ESTADO_PED = {
  pendiente:   { label: "Pendiente",   color: "#f59e0b" },
  produccion:  { label: "En producción", color: "#3b82f6" },
  instalacion: { label: "Instalación", color: "#8b5cf6" },
  entregado:   { label: "Entregado",   color: "#10b981" },
  pagado:      { label: "Pagado",      color: "#059669" },
  cancelado:   { label: "Cancelado",   color: "#ef4444" },
};
