import { z } from "zod";
import type { ChatMessage } from "@/engine/procolmatChatEngine";
import type { CatalogField } from "./catalog-tools";

export const EVALUATION_MODELS = ["google/gemini-3.8-flash", "openai/gpt-5-mini", "anthropic/claude-haiku-5.5"] as const;
export const EVALUATION_QUESTIONS = [
  "¿Qué pegante sirve para porcelanato?",
  "Precios de Pintura Premium Blanca Tipo 2",
  "Presentaciones de Masilla para Drywall",
  "Precios de Impermeabilizante Acrílico Gris",
  "¿Realizan envíos a domicilio?",
  "¿Qué es PROCOLMAT?",
  "¿Cuál es el precio de cemento no incluido en el catálogo?",
] as const;

export const chatInputSchema = z.object({ text: z.string().trim().min(1).max(1200), consent: z.boolean() }).strict();
export const evaluationInputSchema = z.object({ model: z.enum(EVALUATION_MODELS), questionIndex: z.number().int().min(0).max(EVALUATION_QUESTIONS.length - 1), consent: z.literal(true) }).strict();

export interface ChatResult {
  reply: Omit<ChatMessage, "id" | "timestamp">;
  mode: "local" | "openrouter" | "blocked" | "error" | "derived";
  notice: string;
  model: string | null;
  latencyMs: number | null;
  promptTokens: number | null;
  completionTokens: number | null;
  cost: number | null;
  costUnit: "OpenRouter credits";
  usedFields: { recordId: string; fields: CatalogField[] }[];
  evidenceIds: string[];
  toolCalls: string[];
}