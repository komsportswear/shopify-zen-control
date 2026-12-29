export const salesReps = [
  { name: "Paola Álvarez", phone: "573057884628" },
  { name: "Angie Andrade", phone: "573125808450" },
  { name: "Camila Andrade", phone: "573107269301" },
] as const;
export type SalesRep = (typeof salesReps)[number];
export type CatalogKind = "distribuidores" | "personalizados" | "white-label";
export interface CatalogHandoff { rep: SalesRep; url: string }

// Equal probability per lead, not a globally coordinated round-robin.
export const selectSalesRep = (random = Math.random): SalesRep =>
  salesReps[Math.floor(random() * salesReps.length)];

export const catalogUrl = (rep: SalesRep, kind: CatalogKind, fields: Record<string, string>, language: "es" | "en" = "es") => {
  const en = language === "en";
  const catalog = kind === "distribuidores" ? "mayorista" : kind === "personalizados" ? "de personalizados" : "de maquila";
  const intro = en
    ? `Hi ${rep.name}, I submitted my inquiry on KOM's website. Please send me the private-label catalog so we can move forward.`
    : `Hola ${rep.name}, envié mi solicitud en el sitio de KOM. Quiero recibir el catálogo ${catalog} y continuar con ${kind === "distribuidores" ? "mi solicitud de distribución" : "mi proyecto"}.`;
  const details = [
    [en ? "Name" : "Nombre", fields.name || fields.nombre],
    [en ? "Company / team" : "Empresa / equipo", fields.company || fields.company_team || fields.tienda],
    [en ? "Location" : "Ubicación", [fields.city || fields.ciudad, fields.country || fields.pais].filter(Boolean).join(", ")],
    [en ? "Business / project" : "Negocio / proyecto", fields.buyer_type || fields.project_type || fields.tipoNegocio],
    [en ? "Products" : "Productos", fields.products],
    [en ? "Quantity" : "Cantidad", fields.quantity_range],
    [en ? "Design" : "Diseño", fields.design_status],
    [en ? "Target date" : "Fecha objetivo", fields.target_date || fields.desired_date],
    [en ? "Email" : "Correo", fields.email],
  ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
  return `https://wa.me/${rep.phone}?text=${encodeURIComponent(`${intro}\n\n${details}`)}`;
};

// The handoff is available only after the sender resolves. A no-cors response
// cannot prove that Apps Script wrote the row; never claim confirmed receipt.
export async function submitWithRep<T extends object>(
  lead: T, rep: SalesRep, kind: CatalogKind,
  send: (lead: T & { asesora_asignada: string }) => Promise<void>,
  language: "es" | "en" = "es",
): Promise<CatalogHandoff> {
  await send({ ...lead, asesora_asignada: rep.name });
  return { rep, url: catalogUrl(rep, kind, lead as Record<string, string>, language) };
}
