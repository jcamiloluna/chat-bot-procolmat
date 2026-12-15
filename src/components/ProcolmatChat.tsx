import { useEffect, useRef, useState, type FC, type FormEvent } from "react";
import {
  ArrowUp,
  CircleAlert,
  Bot,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Globe,
  Info,
  Lock,
  MessageSquareText,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { EMPRESA_PROCOLMAT } from "../data/catalogoProcolmat";
import { type ChatMessage, SUGERENCIAS_INICIALES } from "../engine/procolmatChatEngine";

interface ProcolmatChatProps {
  messages: ChatMessage[];
  isThinking: boolean;
  onSendMessage: (text: string) => void;
  onReset: () => void;
  onShowErrorExample: () => void;
  mode: "local" | "openrouter";
}

const SourceIcon: FC<{ id: "web" | "csv" | "pdf" }> = ({ id }) => {
  const cls = "w-3.5 h-3.5 shrink-0";
  if (id === "web") return <Globe className={cls} aria-hidden="true" />;
  if (id === "csv") return <FileSpreadsheet className={cls} aria-hidden="true" />;
  return <FileText className={cls} aria-hidden="true" />;
};

const BotAvatar: FC = () => (
  <div className="w-8 h-8 rounded-lg bg-header text-brand-orange flex items-center justify-center shrink-0 ring-1 ring-border">
    <Bot className="w-4 h-4" aria-hidden="true" />
  </div>
);

export const ProcolmatChat: FC<ProcolmatChatProps> = ({
  messages,
  isThinking,
  onSendMessage,
  onReset,
  onShowErrorExample,
  mode,
}) => {
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isThinking]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isThinking) return;
    onSendMessage(trimmed);
    setInputValue("");
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (text: string) => {
    if (isThinking) return;
    onSendMessage(text);
    inputRef.current?.focus();
  };

  const isEmptyState = messages.length === 0 && !isThinking;

  return (
    <section
      aria-label="Asistente Virtual PROCOLMAT"
      className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_40px_-12px_rgb(0_0_0/0.12)] h-[calc(100vh-10.5rem)] min-h-150"
    >
      {/* Barra de identidad del asistente */}
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BotAvatar />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground leading-tight font-display">
              Asistente Virtual {EMPRESA_PROCOLMAT.nombre}
            </p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground leading-tight mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              {mode === "local" ? "Motor local por reglas · Sin envío al proveedor" : "OpenRouter · Evidencia del catálogo local"}
            </p>
          </div>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={onReset}
            title="Reiniciar conversación"
            className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-muted-foreground hover:text-foreground border border-border hover:bg-muted rounded-lg transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Nueva conversación</span>
          </button>
        )}
      </div>

      {/* Aviso de IA */}
      <div
        role="note"
        aria-label="Aviso de inteligencia artificial"
        className="flex items-start gap-2.5 px-5 py-2.5 bg-brand-orange/10 border-b border-brand-orange/25 shrink-0"
      >
        <Info className="w-4 h-4 text-brand-orange mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-foreground/80">
          <strong className="font-semibold text-foreground">
            Estás hablando con una IA y esta puede cometer errores.
          </strong>{" "}
          No hace cotizaciones formales, no confirma inventario en tiempo real ni
          decide si un producto es seguro o adecuado para tu obra. Confirma precios
          y fichas con un asesor de {EMPRESA_PROCOLMAT.nombre}.
        </p>
      </div>

      {/* Cuerpo */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-8 space-y-7 bg-background">
        {isEmptyState && (
          <div className="h-full flex flex-col justify-center max-w-3xl mx-auto space-y-8">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-header text-brand-orange flex items-center justify-center">
                <MessageSquareText className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground text-balance">
                ¿En qué podemos ayudarte hoy?
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
                {EMPRESA_PROCOLMAT.lema} Consulta pegantes, estucos, masillas,
                impermeabilizantes, lechadas, pinturas o información corporativa.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Consultas frecuentes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {SUGERENCIAS_INICIALES.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => handleSuggestionClick(sug)}
                    className="group flex items-center justify-between gap-3 text-left px-4 py-3 text-sm font-medium text-foreground bg-card border border-border hover:border-brand-orange/60 hover:shadow-sm rounded-xl transition-all focus-visible:outline-2 focus-visible:outline-brand-orange"
                  >
                    <span>{sug}</span>
                    <ArrowUp className="w-3.5 h-3.5 rotate-45 text-muted-foreground group-hover:text-brand-orange shrink-0 transition-colors" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onShowErrorExample}
                className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <CircleAlert className="w-3.5 h-3.5" aria-hidden="true" />
                Ver ejemplo de error honesto
              </button>
            </div>

            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              Por tu seguridad, no compartas datos personales (documento, correo o celular) en este chat.
            </p>
          </div>
        )}

        {messages.map((msg) => {
          if (msg.sender === "user") {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] sm:max-w-[60%]">
                  <div className="bg-header text-header-foreground rounded-2xl rounded-tr-md px-4 py-2.5 text-sm leading-relaxed shadow-sm">
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                  <div className="mt-1 pr-1 text-right text-[11px] text-muted-foreground font-mono tabular-nums">
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          }

          const nFuentes = msg.fuentes?.length ?? 0;

          return (
            <div key={msg.id} className="flex items-start gap-3">
              <BotAvatar />
              <div className="flex-1 min-w-0 max-w-5xl space-y-3">
                <div className="flex items-baseline gap-2 text-xs">
                  <span className="font-semibold text-foreground">Asistente IA</span>
                  <span className="font-mono tabular-nums text-muted-foreground">{msg.timestamp}</span>
                </div>

                <div className={`bg-card border ${msg.esError ? "border-destructive/50" : "border-border"} rounded-2xl rounded-tl-md px-4 py-3.5 space-y-3.5 shadow-sm`}>
                  {msg.esError && (
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-destructive">
                      <CircleAlert className="w-3.5 h-3.5" aria-hidden="true" />
                      Error: respuesta no disponible
                    </p>
                  )}
                  <p className="text-[15px] leading-relaxed whitespace-pre-line text-foreground/90">{msg.text}</p>

                  {msg.productos && msg.productos.length > 0 && (
                    <div className="border border-border rounded-xl overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-muted text-muted-foreground">
                              <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-[10px]">Producto</th>
                              <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-[10px]">Presentación</th>
                              <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-[10px] text-right">Precio</th>
                              <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-[10px]">Observaciones</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {msg.productos.map((item, idx) => (
                              <tr key={`${item.producto}-${item.presentacion}-${idx}`} className="even:bg-muted/40 hover:bg-brand-orange/5 transition-colors">
                                <td className="py-2.5 px-3 font-medium text-foreground">{item.producto}</td>
                                <td className="py-2.5 px-3 text-foreground/80 whitespace-nowrap">{item.presentacion}</td>
                                <td className="py-2.5 px-3 font-mono font-semibold text-brand-navy text-right tabular-nums whitespace-nowrap">
                                  {item.precio} <span className="text-muted-foreground font-normal">{item.moneda}</span>
                                </td>
                                <td className="py-2.5 px-3 text-muted-foreground">{item.observaciones}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {msg.whatsappCta && (
                    <a
                      href={msg.whatsappCta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-9 px-4 text-xs font-semibold text-brand-black bg-brand-orange hover:bg-brand-orange-hover rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                    >
                      <span>{msg.whatsappCta.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  {/* Pie de divulgación */}
                  <div className="pt-3 border-t border-border space-y-2">
                    {nFuentes > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {msg.fuentes!.map((fuente) => (
                          <a
                            key={fuente.id}
                            href={fuente.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 h-7 px-2.5 text-[11px] font-medium text-brand-navy bg-muted hover:bg-brand-orange/10 border border-border rounded-md transition-colors"
                          >
                            <SourceIcon id={fuente.id} />
                            <span>{fuente.etiqueta}</span>
                          </a>
                        ))}
                      </div>
                    )}
                    <p className="flex items-start gap-1.5 text-[11px] text-muted-foreground leading-relaxed">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />
                      {nFuentes > 0
                        ? `Respuesta basada en ${nFuentes} fuente(s) de referencia. Verifica los datos importantes.`
                        : "Sin evidencia verificada: consulta con un asesor."}
                    </p>
                  </div>
                </div>

                {msg.sugerencias && msg.sugerencias.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {msg.sugerencias.map((sug) => (
                      <button
                        key={sug}
                        type="button"
                        onClick={() => handleSuggestionClick(sug)}
                        className="h-8 px-3 text-xs font-medium text-foreground/80 bg-card hover:text-foreground border border-border hover:border-brand-orange/60 rounded-full transition-colors whitespace-nowrap"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isThinking && (
          <div className="flex items-start gap-3" aria-live="polite">
            <BotAvatar />
            <div className="bg-card border border-border rounded-2xl rounded-tl-md px-4 py-3 flex items-center gap-3 shadow-sm">
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange thinking-dot-1" />
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange thinking-dot-2" />
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange thinking-dot-3" />
              </div>
              <span className="text-xs text-muted-foreground">Consultando fuentes oficiales…</span>
            </div>
          </div>
        )}
      </div>

      {/* Compositor */}
      <form onSubmit={handleSubmit} className="bg-card border-t border-border px-4 sm:px-5 py-4 shrink-0">
        <label htmlFor="procolmat-chat-input" className="sr-only">
          Escribe tu pregunta sobre productos o información de PROCOLMAT
        </label>
        <div className="flex items-center gap-2 pl-4 pr-1.5 py-1.5 bg-background border border-border rounded-xl focus-within:border-brand-navy focus-within:ring-4 focus-within:ring-brand-navy/10 transition-all">
          <input
            id="procolmat-chat-input"
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe tu consulta sobre productos, precios o la empresa…"
            className="flex-1 min-w-0 h-9 text-sm text-foreground placeholder:text-muted-foreground bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isThinking}
            aria-label="Enviar"
            className="h-9 w-9 inline-flex items-center justify-center text-header-foreground bg-header hover:bg-header-hover disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed rounded-lg transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Las conversaciones no se almacenan. Para decisiones de compra, habla con un asesor.
        </p>
      </form>
    </section>
  );
};
