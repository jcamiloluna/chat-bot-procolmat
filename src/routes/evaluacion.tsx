import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { evaluateModel, chatStatus } from "@/lib/procolmat.functions";
import { EVALUATION_MODELS, EVALUATION_QUESTIONS, type ChatResult } from "@/lib/chat-contract";

export const Route = createFileRoute("/evaluacion")({
  loader: () => chatStatus(),
  errorComponent: () => <p className="p-6">No se pudo consultar la configuración de evaluación. Recarga la página.</p>,
  notFoundComponent: () => <p>Evaluación no encontrada.</p>,
  head: () => ({ meta: [
    { title: "PROCOLMAT — Evaluación comparativa" },
    { name: "description", content: "Evaluación controlada de tres modelos OpenRouter con evidencia local, sin resultados inventados." },
    { property: "og:title", content: "PROCOLMAT — Evaluación comparativa" },
    { property: "og:description", content: "Respuestas, métricas reportadas y puntuaciones humanas; datos solo locales." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: Evaluation,
});

type EvaluationRow = { id: string; date: string; question: string; requestedModel: string; result: ChatResult; quality: string; fidelity: string };

function Evaluation() {
  const provider = Route.useLoaderData();
  const [consent, setConsent] = useState(false);
  const [rows, setRows] = useState<EvaluationRow[]>([]);
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState("");
  const [progress, setProgress] = useState(0);
  const evaluate = useServerFn(evaluateModel);
  const mutation = useMutation({ mutationFn: evaluate });

  const run = async () => {
    if (!consent || !provider.configured || running) return;
    setRunning(true); setNotice(""); setProgress(0);
    let completed = 0;
    try {
      // Sequential, bounded requests: identical questions and evidence policy for all models.
      for (const model of EVALUATION_MODELS) {
        for (let questionIndex = 0; questionIndex < EVALUATION_QUESTIONS.length; questionIndex++) {
          const result = await mutation.mutateAsync({ data: { model, questionIndex, consent: true } });
          const question = EVALUATION_QUESTIONS[questionIndex];
          if (!question) continue;
          setRows((prev) => [...prev, { id: crypto.randomUUID(), date: new Date().toISOString(), question, requestedModel: model, result, quality: "", fidelity: "" }]);
          setProgress(++completed);
          if (result.mode === "local") { setNotice("La clave no está disponible. Evaluación detenida; no hay mediciones de proveedor."); return; }
        }
      }
      setNotice("Ejecución finalizada. Revisa errores y derivaciones; puntúa solo lo observado. No se eligió un ganador.");
    } catch {
      setNotice("Se interrumpió la evaluación. Los resultados ya recibidos siguen aquí; no se inventaron métricas ni se cambió de modelo.");
    } finally { setRunning(false); }
  };

  const flattened = () => rows.map((row) => ({
    fecha: row.date, pregunta: row.question, modelo_solicitado: row.requestedModel,
    modelo_reportado: row.result.model, estado: row.result.mode, respuesta: row.result.reply.text,
    latencia_ms: row.result.latencyMs, tokens_entrada: row.result.promptTokens,
    tokens_salida: row.result.completionTokens, costo_reportado: row.result.cost,
    unidad_costo: row.result.costUnit, calidad: row.quality, fidelidad: row.fidelity,
    fuentes: JSON.stringify(row.result.reply.fuentes ?? []), campos: JSON.stringify(row.result.usedFields),
    herramientas: JSON.stringify(row.result.toolCalls), aviso: row.result.notice,
  }));
  const download = (format: "json" | "csv") => {
    const data = flattened();
    const safeCsv = (value: unknown) => {
      let text = value == null ? "" : String(value);
      if (/^[=+@-]/.test(text)) text = "'" + text;
      return `"${text.replace(/"/g, '""')}"`;
    };
    const keys = Object.keys(data[0] ?? {});
    const content = format === "json" ? JSON.stringify({ protocol: "PROCOLMAT extractivo v1", questions: EVALUATION_QUESTIONS, results: data }, null, 2)
      : "\uFEFF" + [keys.map(safeCsv).join(","), ...data.map((row) => Object.values(row).map(safeCsv).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob([content], { type: format === "json" ? "application/json" : "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = `procolmat-evaluacion.${format}`; link.click(); URL.revokeObjectURL(url);
  };
  const score = (id: string, field: "quality" | "fidelity", value: string) => setRows((prev) => prev.map((row) => row.id === id ? { ...row, [field]: value } : row));

  return <main className="min-h-screen bg-background text-foreground px-4 py-8 sm:px-8">
    <div className="max-w-7xl mx-auto space-y-6">
      <Link to="/" className="text-sm underline underline-offset-4">← Volver al chat PROCOLMAT</Link>
      <header className="space-y-2"><p className="text-sm text-muted-foreground">Macro reto · Evidencia, no supuestos</p><h1 className="text-3xl font-bold">Evaluación comparativa</h1><p>El mismo conjunto de {EVALUATION_QUESTIONS.length} preguntas no sensibles para tres modelos, sin fallbacks ni ganadores automáticos.</p></header>
      <section className="p-5 border border-border bg-card rounded-2xl space-y-4">
        <div className="flex flex-wrap gap-2">{EVALUATION_MODELS.map((model) => <span key={model} className="border border-border rounded-lg px-3 py-2 text-xs font-mono">{model}</span>)}</div>
        <details><summary>Preguntas y protocolo</summary><ol className="list-decimal pl-5 mt-3 space-y-1">{EVALUATION_QUESTIONS.map((q) => <li key={q}>{q}</li>)}</ol><p className="mt-3 text-sm">Dos llamadas máximas por consulta con evidencia: herramientas y selección extractiva. Sin evidencia, se deriva sin llamar al proveedor. La latencia mide ese recorrido del servidor, no p50/p95. Los tokens y el costo se suman solo si la API los reporta en ambas llamadas. Ausencia de datos = por medir, nunca cero estimado.</p></details>
        <label className="flex gap-3 items-start"><input type="checkbox" checked={consent} disabled={running} onChange={(e) => setConsent(e.target.checked)} className="mt-1" /><span>Autorizo enviar este conjunto fijo y la evidencia local a OpenRouter y sus proveedores. Entiendo que la ejecución consume saldo de OpenRouter. Se solicita ZDR y no recopilación; aplican sus políticas y excepciones legales.</span></label>
        {!provider.configured && <p role="status">Falta OPENROUTER_API_KEY. Puedes usar el chat local; no hay evaluación ejecutada ni métricas disponibles.</p>}
        <p className="text-sm text-muted-foreground">Resultados únicamente en la memoria de esta página. Recargar o salir los elimina; exporta antes. No se guardan conversaciones ni puntuaciones en el servidor.</p>
        <div className="flex flex-wrap gap-3">
          <button disabled={!consent || !provider.configured || running} onClick={() => void run()} className="bg-header text-header-foreground rounded-lg px-4 py-2 disabled:opacity-40">{running ? `Evaluando ${progress}/21…` : "Ejecutar comparación (21 preguntas)"}</button>
          <button disabled={!rows.length} onClick={() => download("csv")} className="border border-border rounded-lg px-4 py-2 disabled:opacity-40">Exportar CSV</button>
          <button disabled={!rows.length} onClick={() => download("json")} className="border border-border rounded-lg px-4 py-2 disabled:opacity-40">Exportar JSON</button>
          <button disabled={running || !rows.length} onClick={() => setRows([])} className="border border-border rounded-lg px-4 py-2 disabled:opacity-40">Borrar resultados locales</button>
        </div>
        {notice && <p role="status">{notice}</p>}
      </section>
      <p className="text-sm">Rúbrica 1–5: 1 = incorrecta/sin respaldo; 3 = parcialmente útil/fiel; 5 = completa y fiel al catálogo. Sin puntuar permanece vacío. Evalúa el sistema extractivo completo, no generación libre del modelo.</p>
      {!rows.length && <div className="border border-dashed border-border rounded-2xl p-10 text-center text-muted-foreground">Sin resultados. Todas las mediciones están por realizar.</div>}
      {rows.map((row) => <article key={row.id} className="p-5 bg-card border border-border rounded-2xl space-y-3">
        <div className="text-xs font-mono text-muted-foreground">{row.requestedModel} · {row.result.mode} · {row.date}</div>
        <h2 className="font-semibold">{row.question}</h2><p className="whitespace-pre-wrap text-sm">{row.result.reply.text}</p>
        <dl className="flex flex-wrap gap-5 text-sm"><div><dt>Latencia del recorrido</dt><dd>{row.result.latencyMs === null ? "Por medir" : `${row.result.latencyMs} ms`}</dd></div><div><dt>Tokens entrada / salida</dt><dd>{row.result.promptTokens ?? "No reportado"} / {row.result.completionTokens ?? "No reportado"}</dd></div><div><dt>Costo API (créditos OpenRouter)</dt><dd>{row.result.cost ?? "No reportado"}</dd></div></dl>
        <p className="text-xs text-muted-foreground">{row.result.notice}</p>
        <details className="text-xs"><summary>Fuentes y campos usados</summary><pre className="whitespace-pre-wrap overflow-auto">{JSON.stringify({ fuentes: row.result.reply.fuentes, campos: row.result.usedFields, evidencias: row.result.evidenceIds, herramientas: row.result.toolCalls }, null, 2)}</pre></details>
        <div className="flex flex-wrap gap-5">{(["quality", "fidelity"] as const).map((field) => <label key={field} className="text-sm">{field === "quality" ? "Calidad" : "Fidelidad"}<select className="ml-2 bg-background border border-border rounded px-2 py-1" value={row[field]} onChange={(e) => score(row.id, field, e.target.value)}><option value="">Sin puntuar</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>)}</div>
      </article>)}
    </div>
  </main>;
}