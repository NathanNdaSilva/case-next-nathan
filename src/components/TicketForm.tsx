"use client";

import { useFormStatus } from "react-dom";
import { useActionState } from "react";
import { createTicketAction } from "../lib/actions";

interface FormState {
  error: string | null;
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-meta-gradient text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:opacity-90 transition-opacity focus:ring-4 focus:ring-meta-cyan/30 mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
    >
      {pending ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          enviando...
        </>
      ) : (
        "enviar chamado"
      )}
    </button>
  );
}

export default function TicketForm() {
  const [state, formAction] = useActionState(
    async (prevState: FormState, formData: FormData): Promise<FormState> => {
      try {
        await createTicketAction(formData);
        return { error: null };
      } catch (err: unknown) {
        if (err instanceof Error) {
          return { error: err.message };
        }
        return { error: "Ocorreu um erro inesperado ao criar o ticket." };
      }
    },
    { error: null },
  );
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-fit">
      <h2 className="text-xl font-bold text-slate-800 lowercase">
        Abrir novo chamado
      </h2>

      <form action={formAction} className="mt-6 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="title"
            className="text-sm font-medium text-meta-dark/80 lowercase"
          >
            Título do problema.
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Ex: Teclado não funciona"
            required
            className="px-4 py-3 bg-meta-light/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-meta-cyan focus:border-meta-cyan outline-none transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="description"
            className="text-sm font-medium text-meta-dark/80 lowercase"
          >
            Descrição.
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="descreva o que está acontecendo..."
            required
            rows={4}
            className="px-4 py-3 bg-meta-light/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-meta-cyan focus:border-meta-cyan outline-none transition-all resize-none"
          />
        </div>

        {state?.error && (
          <p className="text-xs text-red-500 font-medium px-1">{state.error}</p>
        )}

        <SubmitButton />
      </form>
    </div>
  );
}
