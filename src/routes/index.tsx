import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ProcolmatChat } from "@/components/ProcolmatChat";
import { ThemeToggle } from "@/components/ThemeToggle";
import { EMPRESA_PROCOLMAT, FUENTES_PROCOLMAT } from "@/data/catalogoProcolmat";
import { type ChatMessage, generateBotResponse } from "@/engine/procolmatChatEngine";
import { chatStatus, sendChat } from "@/lib/procolmat.functions";
import { containsProbablePII, PRIVACY_WARNING } from "@/lib/privacy";
import type { ChatResult } from "@/lib/chat-contract";

function getTimeLabel(): string {
  return new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

const TITLE = "PROCOLMAT — Asistente virtual de materiales";
const DESC = "Consulta precios, fichas técnicas y preguntas frecuentes de PROCOLMAT, fabricante colombiano de acabados para la construcción.";

export const Route = createFileRoute("/")({
  loader: () => chatStatus(),
  errorComponent: () => <p className="p-6">No se pudo cargar el estado del chat. Recarga la página.</p>,
  notFoundComponent: () => <p>Chat no encontrado.</p>,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: App,
});

function App() {
  const provider = Route.useLoaderData();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [consent, setConsent] = useState(false);
  const [notice, setNotice] = useState("");
  const [lastResult, setLastResult] = useState<ChatResult | null>(null);
  const requestVersion = useRef(0);
  const send = useServerFn(sendChat);
  const mutation = useMutation({ mutationFn: send });

  const handleSendMessage = async (text: string) => {
    const cleanText = text.trim();
    if (!cleanText || isThinking) return;
    if (cleanText.length > 1200) {
      setNotice("Reduce la consulta a un máximo de 1200 caracteres.");
      return;
    }
    if (containsProbablePII(cleanText)) {
      setNotice(PRIVACY_WARNING);
      return;
    }
    setNotice("");
    const version = ++requestVersion.current;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: "user",
      text: cleanText,
      timestamp: getTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    try {
      // Without consent the query stays in the browser, even if a key exists.
      const result = consent && provider.configured
        ? await mutation.mutateAsync({ data: { text: cleanText, consent } })
        : null;
      if (version !== requestVersion.current) return;
      const reply = result?.reply ?? generateBotResponse(cleanText);
      if (reply.whatsappCta) reply.whatsappCta = { ...reply.whatsappCta, url: EMPRESA_PROCOLMAT.whatsappUrl };
      setLastResult(result);
      if (result) setNotice(result.notice);
      const botMsg: ChatMessage = {
        ...reply,
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: getTimeLabel(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      if (version === requestVersion.current) {
        setNotice(
          "No se pudo contactar al servidor. No se cambió de modelo; puedes elegir modo local o hablar con el equipo comercial.",
        );
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            sender: "bot",
            text: "No pude obtener una respuesta verificada ahora. Intenta de nuevo en modo local o contacta con un asesor comercial de PROCOLMAT.",
            timestamp: getTimeLabel(),
            esError: true,
            whatsappCta: {
              label: "Hablar con asesor PROCOLMAT",
              url: EMPRESA_PROCOLMAT.whatsappUrl,
            },
          },
        ]);
      }
    } finally {
      if (version === requestVersion.current) setIsThinking(false);
    }
  };

  const handleShowErrorExample = () => {
    requestVersion.current++;
    setIsThinking(false);
    setNotice(
      "Ejemplo ilustrativo del estado de error; no se realizó una consulta al servidor.",
    );
    setLastResult(null);
    setMessages([
      {
        id: "example-user-error",
        sender: "user",
        text: "¿Puedes confirmar si hay inventario disponible hoy?",
        timestamp: getTimeLabel(),
      },
      {
        id: "example-bot-error",
        sender: "bot",
        text: "No pude obtener una respuesta verificada ahora. No voy a inventar la disponibilidad. Intenta de nuevo o habla con un asesor comercial de PROCOLMAT.",
        timestamp: getTimeLabel(),
        esError: true,
        whatsappCta: {
          label: "Hablar con asesor PROCOLMAT",
          url: EMPRESA_PROCOLMAT.whatsappUrl,
        },
      },
    ]);
  };

  const handleReset = () => {
    requestVersion.current++;
    setIsThinking(false);
    setMessages([]);
    setNotice("");
    setLastResult(null);
    setConsent(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Barra superior limpia de 3 zonas */}
      <header className="bg-card/85 backdrop-blur border-b border-border sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href={EMPRESA_PROCOLMAT.sitioWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-brand-orange rounded"
          >
            <span className="w-8 h-8 rounded-lg bg-header text-brand-orange font-display font-extrabold text-sm flex items-center justify-center">P</span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight text-foreground">{EMPRESA_PROCOLMAT.nombre}</span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground mt-1">Centro de atención</span>
            </span>
          </a>

          <nav
            aria-label="Fuentes oficiales de PROCOLMAT"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground"
          >
            <a
              href={FUENTES_PROCOLMAT.web.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sitio web
            </a>
            <a
              href={FUENTES_PROCOLMAT.csv.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Precios CSV
            </a>
            <a
              href={FUENTES_PROCOLMAT.pdf.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Información PDF
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <a
              href={EMPRESA_PROCOLMAT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-brand-black bg-brand-orange hover:bg-brand-orange-hover rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
            >
              <span>Hablar con asesor</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Área principal centrada y sin sobrecarga visual */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6">
        <div className="mb-4 rounded-xl border border-border bg-card p-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <strong>{provider.configured && consent ? `OpenRouter · ${provider.model}` : "Modo local por reglas"}</strong>
            <Link to="/evaluacion" className="underline underline-offset-4">Evaluación de modelos</Link>
          </div>
          {!provider.configured && <p>Falta configurar OPENROUTER_API_KEY en el servidor. El chat sigue disponible localmente, sin enviar consultas a OpenRouter.</p>}
          {provider.configured && <label className="flex items-start gap-2">
            <input type="checkbox" checked={consent} disabled={isThinking} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
            <span>Autorizo enviar mis consultas sin datos personales y los campos de catálogo recuperados a OpenRouter y sus proveedores para responder. No se enviará el historial. Puedo retirar el permiso y continuar localmente. <a href="https://openrouter.ai/docs/guides/privacy/data-collection" target="_blank" rel="noreferrer" className="underline">Política de privacidad</a>.</span>
          </label>}
          <p className="text-xs text-muted-foreground">No se guardan conversaciones. Se solicitan proveedores sin recopilación y con ZDR; existen excepciones legales. El detector de datos personales es preventivo y puede equivocarse.</p>
          {notice && <p role="alert" className="text-sm font-medium">{notice}</p>}
          {lastResult && <details className="text-xs"><summary>Campos y herramientas usados</summary><pre className="overflow-auto whitespace-pre-wrap">{JSON.stringify({ modo: lastResult.mode, modelo: lastResult.model, campos: lastResult.usedFields, evidencias: lastResult.evidenceIds, herramientas: lastResult.toolCalls }, null, 2)}</pre></details>}
        </div>
        <ProcolmatChat
          messages={messages}
          isThinking={isThinking}
          onSendMessage={handleSendMessage}
          onReset={handleReset}
          onShowErrorExample={handleShowErrorExample}
          mode={provider.configured && consent ? "openrouter" : "local"}
        />
      </main>

      {/* Pie de página discreto */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            <span className="font-semibold text-brand-navy">
              {EMPRESA_PROCOLMAT.nombre}
            </span>{" "}
            · {EMPRESA_PROCOLMAT.razonSocial} · {EMPRESA_PROCOLMAT.ciudadBase}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={EMPRESA_PROCOLMAT.sitioWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {EMPRESA_PROCOLMAT.sitioWeb}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={EMPRESA_PROCOLMAT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono tabular-nums hover:text-foreground transition-colors"
            >
              {EMPRESA_PROCOLMAT.whatsappNumero}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
