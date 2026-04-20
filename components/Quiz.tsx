"use client";

import { useState } from "react";
import { quiz, type Answers } from "@/lib/quiz";

type Props = {
  onComplete: (answers: Answers) => void;
  onExit: () => void;
};

export default function Quiz({ onComplete, onExit }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const question = quiz[step];
  const progress = ((step + (answers[question.id] ? 1 : 0)) / quiz.length) * 100;

  const choose = (optionId: string) => {
    const next = { ...answers, [question.id]: optionId };
    setAnswers(next);
    // small delay so the selection feels tactile
    setTimeout(() => {
      if (step < quiz.length - 1) {
        setStep(step + 1);
      } else {
        onComplete(next);
      }
    }, 280);
  };

  const back = () => {
    if (step === 0) {
      onExit();
    } else {
      setStep(step - 1);
    }
  };

  return (
    <section className="relative mx-auto max-w-4xl px-6 pt-10 pb-24 sm:pt-16">
      {/* top bar */}
      <div className="flex items-center justify-between">
        <button onClick={back} className="btn-ghost -ml-4">
          <ArrowLeft className="h-4 w-4" />
          {step === 0 ? "Back home" : "Previous"}
        </button>
        <div className="text-xs uppercase tracking-widest text-muted">
          {step + 1} / {quiz.length}
        </div>
      </div>

      {/* progress */}
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-line">
        <div
          className="h-full rounded-full bg-terracotta transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* question */}
      <div key={question.id} className="mt-14 animate-slide-up">
        <div className="eyebrow">{question.eyebrow}</div>
        <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          {question.title}
        </h2>
        {question.subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-muted">{question.subtitle}</p>
        )}

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {question.options.map((opt) => {
            const selected = answers[question.id] === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => choose(opt.id)}
                className={[
                  "group flex items-start gap-4 rounded-2xl border bg-paper p-5 text-left transition-all",
                  selected
                    ? "border-terracotta bg-sand/40 shadow-cozy"
                    : "border-line hover:-translate-y-0.5 hover:border-terracotta/60 hover:shadow-cozy",
                ].join(" ")}
              >
                {opt.emoji && (
                  <div
                    className={[
                      "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border text-xl transition-colors",
                      selected
                        ? "border-terracotta bg-paper"
                        : "border-line bg-sand/40 group-hover:border-terracotta/60",
                    ].join(" ")}
                  >
                    {opt.emoji}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="font-display text-xl leading-tight">{opt.label}</div>
                  {opt.caption && (
                    <div className="mt-1 text-sm text-muted">{opt.caption}</div>
                  )}
                </div>
                <div
                  className={[
                    "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border transition-all",
                    selected
                      ? "border-terracotta bg-terracotta text-canvas"
                      : "border-line text-transparent group-hover:border-terracotta/60",
                  ].join(" ")}
                >
                  <Check className="h-3 w-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* small reassurance */}
      <div className="mt-10 text-center text-xs text-muted">
        Tip: your choices are stitched into a detailed prompt and rendered by OpenAI.
        Your API key stays safe on the server — never sent to your browser.
      </div>
    </section>
  );
}

function ArrowLeft({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="3">
      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
