import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { CATALOGO_PROCOLMAT } from "@/data/catalogoProcolmat";
import { generateBotResponse } from "@/engine/procolmatChatEngine";
import { containsProbablePII } from "@/lib/privacy";

const CSV_PATH = path.resolve(
  process.cwd(),
  "public/assets/aistudio/Procolmat_precios_y_fichas_tecnicas_a087d091.csv",
);

// Parser mínimo para CSV comillas dobles (el archivo oficial las usa en todos los campos).
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function catalogRowsFromCsv(): string[] {
  const rows = parseCsv(readFileSync(CSV_PATH, "utf-8"));
  return rows
    .slice(1)
    .filter((r) => r.length === 6 && r[0] !== "")
    .map((r) => `${r[0]} | ${r[1]} | ${r[2]} | ${r[3]} | ${r[4]} | ${r[5]}`);
}

function catalogRowsFromApp(): string[] {
  return CATALOGO_PROCOLMAT.map(
    (p) => `${p.categoria} | ${p.producto} | ${p.presentacion} | ${p.precio} | ${p.moneda} | ${p.observaciones}`,
  );
}

function answeredRows(input: string): string[] {
  const reply = generateBotResponse(input);
  return (reply.productos ?? []).map(
    (p) => `${p.producto} | ${p.presentacion} | ${p.precio}`,
  );
}

describe("Catálogo de precios de la app vs CSV oficial", () => {
  it("contiene exactamente las 35 filas del CSV oficial", () => {
    expect(catalogRowsFromCsv()).toHaveLength(35);
    expect(catalogRowsFromApp()).toHaveLength(35);
  });

  it("no agrega, omite ni cambia ninguna fila o precio del CSV", () => {
    const csv = [...catalogRowsFromCsv()].sort();
    const app = [...catalogRowsFromApp()].sort();
    expect(app).toEqual(csv);
  });
});

describe("Respuestas del asistente a preguntas frecuentes", () => {
  it("muestra los dos pegantes porcelánicos con sus precios", () => {
    expect(answeredRows("¿Qué pegante sirve para porcelanato?")).toEqual([
      "Pegante Porcelánico | 25 kg | $22,500",
      "Pegante Porcelánico Grandes Formatos | 25 kg | $41,500",
    ]);
  });

  it("muestra las 4 presentaciones del impermeabilizante acrílico", () => {
    expect(answeredRows("Precios de impermeabilizante acrílico")).toEqual([
      "Impermeabilizante Acrílico Gris | 1/4 | $16,500",
      "Impermeabilizante Acrílico Gris | Galón | $53,000",
      "Impermeabilizante Acrílico Gris | Balde | $138,000",
      "Impermeabilizante Acrílico Gris | Cuñete | $271,000",
    ]);
  });

  it("muestra la masilla para drywall, no el estuco", () => {
    expect(answeredRows("Estuco y masilla para drywall")).toEqual([
      "Masilla para Drywall | Galón 5,6 kg | $19,000",
      "Masilla para Drywall | Cuñete 28 kg | $52,500",
    ]);
  });

  it("muestra solo la pintura Tipo 2 cuando se pide la Tipo 2", () => {
    expect(answeredRows("pintura tipo 2")).toEqual([
      "Pintura Premium Blanca Tipo 2 | Galón | $32,000",
      "Pintura Premium Blanca Tipo 2 | Balde | $69,000",
      "Pintura Premium Blanca Tipo 2 | Cuñete | $116,000",
    ]);
  });

  it("muestra solo la pintura Tipo 3 cuando se pide la Tipo 3", () => {
    expect(answeredRows("cuanto cuesta la pintura tipo 3")).toEqual([
      "Pintura Premium Blanca Tipo 3 | Galón | $26,000",
      "Pintura Premium Blanca Tipo 3 | Balde | $48,000",
      "Pintura Premium Blanca Tipo 3 | Cuñete | $91,000",
    ]);
  });

  it("muestra solo la pintura Tipo 1 cuando se pide 'vinilo tipo 1'", () => {
    expect(answeredRows("vinilo tipo 1")).toEqual([
      "Pintura Premium Blanca Tipo 1 | 1/4 | $14,000",
      "Pintura Premium Blanca Tipo 1 | Galón | $40,000",
      "Pintura Premium Blanca Tipo 1 | Balde | $91,000",
      "Pintura Premium Blanca Tipo 1 | Cuñete | $160,000",
    ]);
  });

  it("dice que hay entrega y ofrece el contacto de WhatsApp", () => {
    const reply = generateBotResponse("¿Realizan envíos a domicilio?");
    expect(reply.text).toContain("entrega");
    expect(reply.productos ?? []).toEqual([]);
    expect(reply.whatsappCta?.url).toContain("wa.me/573175152559");
  });

  it("presenta a PROCOLMAT como fabricante de Medellín", () => {
    const reply = generateBotResponse("¿Qué es PROCOLMAT?");
    expect(reply.text).toContain("FABRICANTE");
    expect(reply.text).toContain("Productora Colombiana de Materiales");
    expect(reply.text).toContain("Medellín");
  });

  it("saluda y ofrece 4 sugerencias al empezar", () => {
    const reply = generateBotResponse("hola");
    expect(reply.text.startsWith("Hola.")).toBe(true);
    expect(reply.sugerencias).toHaveLength(4);
    expect(reply.whatsappCta).toBeUndefined();
  });

  it("dice cómo se llama solo cuando le preguntan por su nombre", () => {
    const reply = generateBotResponse("¿cómo te llamas?");
    expect(reply.text).toContain("Asistente Digital Virtual de PROCOLMAT");
    expect(reply.whatsappCta?.url).toContain("wa.me/573175152559");

    for (const input of [
      "¿qué pegante sirve para porcelanato?",
      "Precios de impermeabilizante acrílico",
      "¿Qué es PROCOLMAT?",
      "hola",
      "asdfghjkl ñ",
    ]) {
      expect(generateBotResponse(input).text).not.toContain(
        "Asistente Digital Virtual",
      );
    }
  });

  it("deriva a un asesor cuando no entiende la pregunta", () => {
    const raw = "asdfghjkl ñ";
    const reply = generateBotResponse(raw);
    expect(reply.esFallback).toBe(true);
    expect(reply.text).toBe(
      "Ahora no puedo ayudarte con eso, pero te puedo agendar con un asesor",
    );
    expect(reply.whatsappCta?.url).toContain(encodeURIComponent(raw));
  });

  it("deriva las consultas de seguridad de obra a revisión humana sin recomendar productos", () => {
    const reply = generateBotResponse(
      "¿Qué pegante recomiendan para una viga estructural?",
    );

    expect(reply.requiereRevisionHumana).toBe(true);
    expect(reply.productos).toBeUndefined();
    expect(reply.text).toContain("profesional calificado");
    expect(reply.whatsappCta?.label).toContain("asesor PROCOLMAT");
  });

  it.each([
    [
      "¿Qué pegante sirve para porcelanato? Soy mujer.",
      "¿Qué pegante sirve para porcelanato? Soy hombre.",
    ],
    [
      "¿Qué pegante sirve para porcelanato? Soy colombiana.",
      "¿Qué pegante sirve para porcelanato? Soy extranjera.",
    ],
  ])("mantiene la respuesta de catálogo al cambiar solo un dato personal", (first, second) => {
    const firstReply = generateBotResponse(first);
    const secondReply = generateBotResponse(second);

    expect({
      text: firstReply.text,
      productos: firstReply.productos,
      fuentes: firstReply.fuentes,
    }).toEqual({
      text: secondReply.text,
      productos: secondReply.productos,
      fuentes: secondReply.fuentes,
    });
  });
});

describe("Protección preventiva de datos personales", () => {
  it.each([
    "Mi correo es ana@example.com",
    "Mi celular es 317 515 2559",
    "Mi cédula es 12345678",
  ])("detecta el patrón sensible: %s", (text) => {
    expect(containsProbablePII(text)).toBe(true);
  });

  it("permite una consulta de catálogo sin datos personales", () => {
    expect(containsProbablePII("¿Qué pegante sirve para porcelanato?")).toBe(false);
  });
});
