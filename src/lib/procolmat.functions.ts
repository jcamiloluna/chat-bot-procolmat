import { createServerFn } from "@tanstack/react-start";
import { chatInputSchema, evaluationInputSchema, EVALUATION_QUESTIONS } from "./chat-contract";

export const chatStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { status } = await import("./procolmat.server");
  return status();
});

export const sendChat = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => chatInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { answer } = await import("./procolmat.server");
    return answer(data.text, data.consent);
  });

export const evaluateModel = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => evaluationInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { answer } = await import("./procolmat.server");
    const question = EVALUATION_QUESTIONS[data.questionIndex];
    if (!question) throw new Error("Pregunta de evaluación no válida");
    return answer(question, data.consent, data.model);
  });