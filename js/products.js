// Catálogo de productos de Reyna Aluminum.
// Precios son referenciales por unidad o m2 según el producto.
window.PRODUCTS = [
  {
    id: "v-corr-2",
    category: "ventanas",
    name: "Ventana corrediza 2 hojas",
    description: "Perfilería de aluminio natural, cristal claro 4 mm, mosquitero opcional.",
    price: 2850,
    unit: "m²",
    badge: "Más vendida",
    icon: "window-corr"
  },
  {
    id: "v-proy",
    category: "ventanas",
    name: "Ventana proyectante",
    description: "Ideal para baños y cocinas. Abre hacia afuera con brazo articulado.",
    price: 3100,
    unit: "m²",
    icon: "window-proj"
  },
  {
    id: "v-fija",
    category: "ventanas",
    name: "Ventana fija panorámica",
    description: "Cristal templado 6 mm. Maximiza la entrada de luz natural.",
    price: 2400,
    unit: "m²",
    icon: "window-fix"
  },
  {
    id: "v-abat",
    category: "ventanas",
    name: "Ventana abatible",
    description: "Apertura lateral completa, excelente ventilación y sellado hermético.",
    price: 3300,
    unit: "m²",
    icon: "window-abat"
  },
  {
    id: "p-entrada",
    category: "puertas",
    name: "Puerta de entrada reforzada",
    description: "Aluminio de 2 mm, cerradura multipunto, opciones con vidrio templado.",
    price: 8500,
    unit: "pieza",
    badge: "Seguridad",
    icon: "door-main"
  },
  {
    id: "p-corr",
    category: "puertas",
    name: "Puerta corrediza de cristal",
    description: "Sistema europeo con rodamientos silenciosos, cristal templado 8 mm.",
    price: 6900,
    unit: "pieza",
    icon: "door-slide"
  },
  {
    id: "p-pleg",
    category: "puertas",
    name: "Puerta plegable 4 hojas",
    description: "Perfecta para terrazas. Se abre completamente liberando el vano.",
    price: 12500,
    unit: "pieza",
    icon: "door-fold"
  },
  {
    id: "p-int",
    category: "puertas",
    name: "Puerta interior residencial",
    description: "Ligera, con panel sólido o medio vidrio esmerilado.",
    price: 4200,
    unit: "pieza",
    icon: "door-interior"
  },
  {
    id: "c-esquina",
    category: "canceles",
    name: "Cancel de baño esquinero",
    description: "Cristal templado 8 mm, herrajes cromados, sellos anti-filtración.",
    price: 7200,
    unit: "pieza",
    badge: "Premium",
    icon: "shower-corner"
  },
  {
    id: "c-frontal",
    category: "canceles",
    name: "Cancel de baño frontal",
    description: "Hoja fija + corrediza, ideal para tinas y duchas rectangulares.",
    price: 6500,
    unit: "pieza",
    icon: "shower-front"
  },
  {
    id: "c-niv",
    category: "canceles",
    name: "Cancel con panel fijo",
    description: "Minimalista, una sola pieza de cristal templado 10 mm.",
    price: 5500,
    unit: "pieza",
    icon: "shower-fix"
  },
  {
    id: "e-domo",
    category: "estructuras",
    name: "Domo de policarbonato",
    description: "Estructura de aluminio, panel alveolar 10 mm con filtro UV.",
    price: 1850,
    unit: "m²",
    icon: "dome"
  },
  {
    id: "e-perg",
    category: "estructuras",
    name: "Pérgola de aluminio",
    description: "Bioclimática o fija. Resistente a lluvia, viento y corrosión.",
    price: 3600,
    unit: "m²",
    badge: "Exterior",
    icon: "pergola"
  },
  {
    id: "e-techo",
    category: "estructuras",
    name: "Techo translúcido",
    description: "Cubierta con lámina de policarbonato compacto, soporta granizo.",
    price: 2100,
    unit: "m²",
    icon: "roof"
  },
  {
    id: "e-mamp",
    category: "estructuras",
    name: "Mampara divisoria",
    description: "Oficinas o comercios. Cristal templado con marco mínimo.",
    price: 2950,
    unit: "m²",
    icon: "divider"
  }
];

// SVG icons for products
window.PRODUCT_ICONS = {
  "window-corr": '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="10" width="80" height="60" rx="2"/><line x1="50" y1="10" x2="50" y2="70"/><rect x="13" y="13" width="34" height="54" fill="rgba(79,179,255,.15)"/><rect x="53" y="13" width="34" height="54" fill="rgba(79,179,255,.25)"/></svg>',
  "window-proj": '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="10" width="80" height="60" rx="2"/><path d="M10 70 L90 50" stroke-dasharray="3 3"/><rect x="13" y="13" width="74" height="54" fill="rgba(79,179,255,.18)"/></svg>',
  "window-fix":  '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="10" width="80" height="60" rx="2"/><rect x="13" y="13" width="74" height="54" fill="rgba(79,179,255,.25)"/></svg>',
  "window-abat": '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="10" width="80" height="60" rx="2"/><path d="M10 40 L90 10" stroke-dasharray="3 3"/><path d="M10 40 L90 70" stroke-dasharray="3 3"/><rect x="13" y="13" width="74" height="54" fill="rgba(79,179,255,.18)"/></svg>',
  "door-main":   '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="30" y="10" width="40" height="65" rx="2"/><circle cx="62" cy="45" r="2" fill="#cfd5e0"/><rect x="34" y="14" width="32" height="20" fill="rgba(79,179,255,.2)"/></svg>',
  "door-slide":  '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="10" width="80" height="65" rx="2"/><line x1="50" y1="10" x2="50" y2="75"/><rect x="13" y="13" width="34" height="59" fill="rgba(79,179,255,.2)"/><rect x="53" y="13" width="34" height="59" fill="rgba(79,179,255,.3)"/></svg>',
  "door-fold":   '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="10" width="80" height="65" rx="2"/><line x1="30" y1="10" x2="30" y2="75"/><line x1="50" y1="10" x2="50" y2="75"/><line x1="70" y1="10" x2="70" y2="75"/><rect x="13" y="13" width="74" height="59" fill="rgba(79,179,255,.2)"/></svg>',
  "door-interior":'<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="30" y="8" width="40" height="67" rx="2"/><rect x="34" y="12" width="32" height="30" fill="rgba(79,179,255,.15)"/><circle cx="62" cy="50" r="1.5" fill="#cfd5e0"/></svg>',
  "shower-corner":'<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><path d="M15 15 H80 V70 H40 L15 45 Z"/><rect x="18" y="18" width="60" height="50" fill="rgba(79,179,255,.22)"/><line x1="40" y1="15" x2="40" y2="70"/></svg>',
  "shower-front":'<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="12" y="12" width="76" height="60" rx="1"/><line x1="50" y1="12" x2="50" y2="72"/><rect x="15" y="15" width="33" height="54" fill="rgba(79,179,255,.15)"/><rect x="52" y="15" width="33" height="54" fill="rgba(79,179,255,.28)"/></svg>',
  "shower-fix":  '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="20" y="10" width="60" height="65" rx="1"/><rect x="23" y="13" width="54" height="59" fill="rgba(79,179,255,.25)"/></svg>',
  "dome":        '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><path d="M10 60 Q50 10 90 60" fill="rgba(79,179,255,.18)"/><line x1="5" y1="60" x2="95" y2="60"/><line x1="25" y1="60" x2="40" y2="25"/><line x1="75" y1="60" x2="60" y2="25"/></svg>',
  "pergola":     '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="20" width="80" height="8"/><line x1="20" y1="28" x2="20" y2="70"/><line x1="80" y1="28" x2="80" y2="70"/><line x1="20" y1="35" x2="80" y2="35"/><line x1="20" y1="45" x2="80" y2="45"/><line x1="20" y1="55" x2="80" y2="55"/></svg>',
  "roof":        '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><path d="M10 55 L50 20 L90 55 Z" fill="rgba(79,179,255,.2)"/><line x1="10" y1="55" x2="90" y2="55"/><line x1="25" y1="55" x2="25" y2="70"/><line x1="75" y1="55" x2="75" y2="70"/></svg>',
  "divider":     '<svg viewBox="0 0 100 80" fill="none" stroke="#cfd5e0" stroke-width="2"><rect x="10" y="15" width="80" height="55"/><line x1="37" y1="15" x2="37" y2="70"/><line x1="63" y1="15" x2="63" y2="70"/><rect x="12" y="17" width="23" height="51" fill="rgba(79,179,255,.2)"/><rect x="39" y="17" width="22" height="51" fill="rgba(79,179,255,.18)"/><rect x="65" y="17" width="23" height="51" fill="rgba(79,179,255,.22)"/></svg>'
};
