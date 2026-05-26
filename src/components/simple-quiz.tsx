"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Circle, RotateCcw, XCircle } from "lucide-react";

import type { QuizQuestion } from "@/lib/theory-content";

type SimpleQuizProps = {
  questions: QuizQuestion[];
  scope?: {
    type: "LESSON" | "MODULE";
    id: string;
  };
};

export function SimpleQuiz({ questions, scope }: SimpleQuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [reviewed, setReviewed] = useState(false);
  const [savedScore, setSavedScore] = useState<number | null>(null);
  const score = useMemo(
    () => questions.filter((question, index) => answers[index] === question.answerIndex).length,
    [answers, questions],
  );

  if (questions.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
        Aun no hay quiz para esta teoria.
      </div>
    );
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-brand-purple">Quiz de seleccion simple</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950">Comprueba la teoria</h2>
        </div>
        {reviewed ? (
          <div className="rounded-full bg-purple-50 px-3 py-1 text-sm font-semibold text-brand-purple">
            {score}/{questions.length} correctas
          </div>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4">
        {questions.map((question, questionIndex) => {
          const selected = answers[questionIndex];
          const isAnswered = typeof selected === "number";

          return (
            <div className="rounded-md border border-slate-200 p-4" key={question.question}>
              <p className="font-semibold text-slate-950">{question.question}</p>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const isCorrect = optionIndex === question.answerIndex;
                  const showCorrect = reviewed && isCorrect;
                  const showWrong = reviewed && isSelected && !isCorrect;

                  return (
                    <button
                      className={`flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left text-sm font-medium transition ${
                        showCorrect
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : showWrong
                            ? "border-rose-300 bg-rose-50 text-rose-800"
                            : isSelected
                              ? "border-brand-purple bg-purple-50 text-brand-forest"
                              : "border-slate-200 bg-white text-slate-700 hover:border-purple-200 hover:bg-purple-50"
                      }`}
                      key={option}
                      onClick={() => {
                        setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }));
                        setReviewed(false);
                      }}
                      type="button"
                    >
                      {showCorrect ? (
                        <CheckCircle2 className="shrink-0" size={18} />
                      ) : showWrong ? (
                        <XCircle className="shrink-0" size={18} />
                      ) : (
                        <Circle className="shrink-0" size={18} />
                      )}
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
              {reviewed && isAnswered && question.explanation ? (
                <p className="mt-3 rounded-md bg-slate-50 p-3 text-sm leading-6 text-slate-600">{question.explanation}</p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          className="inline-flex items-center justify-center rounded-md bg-brand-purple px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#8752f0]"
          onClick={() => {
            setReviewed(true);

            if (!scope || savedScore === score) {
              return;
            }

            void fetch("/api/quiz-attempts", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                scopeType: scope.type,
                lessonId: scope.type === "LESSON" ? scope.id : undefined,
                moduleId: scope.type === "MODULE" ? scope.id : undefined,
                score,
                total: questions.length,
              }),
            }).then((response) => {
              if (response.ok) {
                setSavedScore(score);
              }
            });
          }}
          type="button"
        >
          Revisar respuestas
        </button>
        <button
          className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          onClick={() => {
            setAnswers({});
            setReviewed(false);
            setSavedScore(null);
          }}
          type="button"
        >
          <RotateCcw size={16} />
          Reiniciar
        </button>
      </div>
    </section>
  );
}
