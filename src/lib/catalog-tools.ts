import { z } from "zod";
import { CATALOGO_PROCOLMAT, GUIAS_PRODUCTOS, FUENTES_PROCOLMAT } from "@/data/catalogoProcolmat";
import { generateBotResponse } from "@/engine/procolmatChatEngine";
import { containsProbablePII } from "./privacy";

export const searchSchema = z.object({
  query: z.string().trim().min(1).max(300).refine((s) => !containsProbablePII(s), "No incluyas datos personales"),
  limit: z.number().int().min(1).max(35).default(12),
}).strict();
export const detailSchema = z.object({ id: z.string().regex(/^producto-\d{1,2}$/).max(20) }).strict();

export const catalogRecords = CATALOGO_PROCOLMAT.map((row, index) => ({
  id: `producto-${index + 1}`,
  ...row,
  resumenTecnico: GUIAS_PRODUCTOS.find((guide) => guide.producto === row.producto)?.resumenTecnico ?? "Sin resumen técnico local",
}));
export type CatalogRecord = (typeof catalogRecords)[number];
export const catalogFields = ["categoria", "producto", "presentacion", "precio", "moneda", "observaciones", "resumenTecnico"] as const;
export type CatalogField = (typeof catalogFields)[number];

export function searchProducts(input: unknown) {
  const { query, limit } = searchSchema.parse(input);
  const reply = generateBotResponse(query);
  const names = new Set((reply.productos ?? []).map((row) => row.producto));
  const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const records = names.size > 0
    ? catalogRecords.filter((row) => names.has(row.producto))
    : catalogRecords.filter((row) => norm(`${row.producto} ${row.categoria}`).includes(norm(query)));
  return { records: records.slice(0, limit), sources: [FUENTES_PROCOLMAT.csv], total: records.length };
}

export function productDetail(input: unknown) {
  const { id } = detailSchema.parse(input);
  const record = catalogRecords.find((row) => row.id === id);
  return { record: record ?? null, sources: record ? [FUENTES_PROCOLMAT.csv] : [] };
}

export const readOnlyTools = [
  { type: "function", function: { name: "buscar_productos", description: "Buscar productos en el catálogo local de PROCOLMAT. Solo lectura, sin datos personales.", parameters: z.toJSONSchema(searchSchema) } },
  { type: "function", function: { name: "detalle_producto", description: "Leer campos oficiales de una presentación por su ID. Solo lectura.", parameters: z.toJSONSchema(detailSchema) } },
] as const;