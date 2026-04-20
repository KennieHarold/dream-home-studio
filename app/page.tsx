"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import Quiz from "@/components/Quiz";
import Result from "@/components/Result";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import type { Answers } from "@/lib/quiz";

type Stage = "hero" | "quiz" | "result";

export default function Page() {
  const [stage, setStage] = useState<Stage>("hero");
  const [answers, setAnswers] = useState<Answers>({});

  return (
    <main className="relative">
      {stage === "hero" && <Hero onStart={() => setStage("quiz")} />}

      {stage === "quiz" && (
        <Quiz
          onExit={() => setStage("hero")}
          onComplete={(a) => {
            setAnswers(a);
            setStage("result");
          }}
        />
      )}

      {stage === "result" && (
        <Result
          answers={answers}
          onRestart={() => {
            setAnswers({});
            setStage("quiz");
          }}
        />
      )}

      <Newsletter />
      <Footer />
    </main>
  );
}
