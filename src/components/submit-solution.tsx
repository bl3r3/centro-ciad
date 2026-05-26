"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import dynamic from "next/dynamic";
import Link from "next/link";
import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import { ArrowLeft, ArrowRight, CheckCircle2, Play, RotateCcw, Sparkles } from "lucide-react";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
});

const sharedEditorExtensions = [
  EditorView.lineWrapping,
  EditorView.theme({
    "&": {
      minHeight: "360px",
      fontSize: "16px",
    },
    ".cm-content": {
      minHeight: "360px",
      padding: "18px 0",
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
      lineHeight: "1.7",
    },
    ".cm-line": {
      padding: "0 18px",
    },
    ".cm-gutters": {
      paddingTop: "18px",
      backgroundColor: "#020617",
      color: "#94a3b8",
      borderRightColor: "#1e293b",
    },
    ".cm-activeLine": {
      backgroundColor: "rgba(16, 185, 129, 0.12)",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "rgba(16, 185, 129, 0.14)",
      color: "#d1fae5",
    },
    ".cm-cursor": {
      borderLeftColor: "#34d399",
      borderLeftWidth: "2px",
    },
    ".cm-selectionBackground": {
      backgroundColor: "rgba(52, 211, 153, 0.25) !important",
    },
    ".cm-scroller": {
      minHeight: "360px",
    },
  }),
];

type RunnerResult = {
  status: string;
  results: Array<{
    id: string;
    name: string;
    passed: boolean;
    visible: boolean;
    actual?: string;
    expected?: string;
    error?: string;
  }>;
  error?: string;
  runtimeMs?: number;
  memoryKb?: number;
};

type SubmitSolutionProps = {
  exerciseId: string;
  language: string;
  previousExercise: {
    href: string;
    title: string;
  } | null;
  nextExercise: {
    href: string;
    title: string;
  } | null;
  starterCode: string;
};

export function SubmitSolution({ exerciseId, language, previousExercise, nextExercise, starterCode }: SubmitSolutionProps) {
  const [code, setCode] = useState(starterCode);
  const [result, setResult] = useState<RunnerResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const editorLanguage = language === "HTML" ? html() : language === "CSS" ? css() : language === "JAVASCRIPT" ? javascript() : python();
  const editorExtension = language === "HTML" ? "html" : language === "CSS" ? "css" : language === "JAVASCRIPT" ? "js" : "py";
  const editorExtensions = [editorLanguage, ...sharedEditorExtensions];

  async function run() {
    setIsRunning(true);
    setResult(null);

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ exerciseId, code }),
    });

    const payload = await response.json();
    setResult(payload);

    if (payload.status === "PASSED") {
      celebrateSuccess();
    }

    setIsRunning(false);
  }

  return (
    <section className="grid gap-4">
      <div className="overflow-hidden rounded-md border border-slate-300 bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-300" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              editor.{editorExtension}
            </span>
          </div>
          <button
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-slate-300 hover:bg-slate-800"
            onClick={() => setCode(starterCode)}
            title="Reiniciar código"
            type="button"
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
        </div>
        <CodeMirror
          basicSetup={{
            autocompletion: true,
            bracketMatching: true,
            closeBrackets: true,
            foldGutter: false,
            highlightActiveLine: true,
            highlightActiveLineGutter: true,
            highlightSelectionMatches: true,
            indentOnInput: true,
            lineNumbers: true,
          }}
          extensions={editorExtensions}
          height="360px"
          theme={oneDark}
          value={code}
          onChange={setCode}
        />
      </div>

      <button
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400 sm:w-fit"
        disabled={isRunning}
        onClick={run}
        type="button"
      >
        <Play size={18} />
        {isRunning ? "Ejecutando..." : "Ejecutar tests"}
      </button>

      {result ? (
        <div
          className={
            result.status === "PASSED"
              ? "rounded-md border border-emerald-200 bg-emerald-50 p-4"
              : "rounded-md border border-slate-200 bg-white p-4"
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-slate-950">
              {result.status === "PASSED" ? <CheckCircle2 className="text-emerald-700" size={22} /> : null}
              Resultado: {result.status}
            </h2>
            <p className="text-sm text-slate-500">
              {result.runtimeMs ? `${result.runtimeMs} ms` : "Sin tiempo"} ·{" "}
              {result.memoryKb ? `${result.memoryKb} KB` : "Sin memoria"}
            </p>
          </div>
          {result.status === "PASSED" ? (
            <div className="mt-4 rounded-md border border-emerald-200 bg-white p-4">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="font-semibold text-slate-950">Actividad completada</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Tu solución pasó los tests visibles y ocultos. El progreso quedó guardado.
                  </p>
                  {previousExercise || nextExercise ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {previousExercise ? (
                        <Link
                          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
                          href={previousExercise.href}
                        >
                          <ArrowLeft size={16} />
                          Anterior: {previousExercise.title}
                        </Link>
                      ) : null}
                      {nextExercise ? (
                        <Link
                          className="inline-flex min-h-10 items-center gap-2 rounded-md bg-emerald-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
                          href={nextExercise.href}
                        >
                          Siguiente: {nextExercise.title}
                          <ArrowRight size={16} />
                        </Link>
                      ) : null}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm font-semibold text-emerald-800">Terminaste todos los retos publicados.</p>
                  )}
                </div>
              </div>
            </div>
          ) : null}
          {result.error ? (
            <div className="mt-4 rounded-md border border-red-200 bg-red-50 p-4">
              <p className="font-semibold text-red-900">Revisa este detalle</p>
              <p className="mt-1 text-sm leading-6 text-red-800">{friendlyCodeError(result.error, language)}</p>
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-semibold text-red-900">Ver error técnico</summary>
                <pre className="mt-2 max-h-48 overflow-auto rounded-md bg-white p-3 text-xs leading-5 text-red-900">
                  {result.error}
                </pre>
              </details>
            </div>
          ) : null}
          <div className="mt-4 grid gap-3">
            {result.results.map((test) => (
              <div key={test.id} className="rounded-md border border-slate-200 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-slate-900">{test.name}</p>
                  <span
                    className={
                      test.passed
                        ? "rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800"
                        : "rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-800"
                    }
                  >
                    {test.passed ? "Pasa" : "Falla"}
                  </span>
                </div>
                {test.visible ? (
                  <p className="mt-2 text-sm text-slate-600">
                    Esperado: <code>{test.expected}</code> · Recibido: <code>{test.actual}</code>
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-slate-500">Caso oculto evaluado sin revelar datos.</p>
                )}
                {test.error ? <p className="mt-2 text-sm text-red-700">{test.error}</p> : null}
                {test.error ? <p className="mt-1 text-sm text-slate-600">{friendlyCodeError(test.error, language)}</p> : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function friendlyCodeError(error: string, language: string) {
  if (language === "HTML") {
    return "Revisa que las etiquetas, el contenido y los atributos coincidan con el marcado esperado.";
  }

  if (language === "CSS") {
    return "Revisa el selector, las propiedades CSS y sus valores para que coincidan con el estilo esperado.";
  }

  if (language === "JAVASCRIPT") {
    if (error.includes("SyntaxError")) {
      return "Hay algo que JavaScript no puede leer. Revisa llaves, paréntesis, comillas y punto y coma.";
    }

    if (error.includes("ReferenceError")) {
      return "Estás usando un nombre que JavaScript no conoce. Revisa el nombre de la función, variable o parámetro.";
    }

    if (error.includes("TypeError")) {
      return "La operación recibió un valor inesperado. Revisa si llamas funciones, lees propiedades o comparas datos correctos.";
    }

    if (error.includes("TIMEOUT") || error.toLowerCase().includes("tiempo límite")) {
      return "Tu código tardó demasiado. Revisa si hay un bucle que nunca termina.";
    }

    return "Algo falló al ejecutar el código. Revisa la función, el valor que retorna y compáralo con el ejemplo visible.";
  }

  if (error.includes("SyntaxError")) {
    return "Hay algo que Python no puede leer. Revisa paréntesis, dos puntos al final de def/if/for, comillas y espacios.";
  }

  if (error.includes("IndentationError")) {
    return "Python necesita que los bloques estén alineados. Revisa los espacios debajo de def, if, for o else.";
  }

  if (error.includes("NameError")) {
    return "Estás usando un nombre que Python no conoce. Revisa si escribiste igual el nombre de la función, variable o parámetro.";
  }

  if (error.includes("TypeError")) {
    return "La operación recibió un tipo de dato inesperado. Revisa si estás sumando, llamando o comparando valores correctos.";
  }

  if (error.includes("ZeroDivisionError")) {
    return "Tu código intentó dividir entre cero. Agrega una condición para evitar ese caso.";
  }

  if (error.includes("IndexError")) {
    return "Intentaste leer una posición de una lista que no existe. Revisa el tamaño de la lista antes de usar índices.";
  }

  if (error.includes("KeyError")) {
    return "Intentaste leer una clave de diccionario que no existe. Revisa el nombre de la clave o valida antes de acceder.";
  }

  if (error.includes("TIMEOUT") || error.toLowerCase().includes("tiempo límite")) {
    return "Tu código tardó demasiado. Revisa si hay un bucle que nunca termina.";
  }

  return "Algo falló al ejecutar el código. Revisa la función, el valor que retorna y compáralo con el ejemplo visible.";
}

function celebrateSuccess() {
  const defaults = {
    colors: ["#059669", "#34d399", "#fbbf24", "#38bdf8", "#f472b6"],
    disableForReducedMotion: true,
    spread: 65,
    startVelocity: 36,
    ticks: 180,
    zIndex: 1000,
  };

  confetti({
    ...defaults,
    particleCount: 70,
    origin: { x: 0.25, y: 0.75 },
    angle: 60,
  });

  confetti({
    ...defaults,
    particleCount: 70,
    origin: { x: 0.75, y: 0.75 },
    angle: 120,
  });

  window.setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 90,
      origin: { x: 0.5, y: 0.35 },
      spread: 90,
    });
  }, 180);
}
