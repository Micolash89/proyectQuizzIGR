"use client";

import { useState } from "react";
import { useSimulator } from "@/src/hooks/useSimulator";
import type { SimulatorConfig as SimulatorConfigType } from "@/src/types/simulator";
import SimulatorConfigForm from "@/src/components/SimulatorConfig";
import QuestionCard from "@/src/components/QuestionCard";
import ImmediateFeedback from "@/src/components/ImmediateFeedback";
import ResultsDashboard from "@/src/components/ResultsDashboard";
import SolutionsPanel from "@/src/components/SolutionsPanel";
import ThemeToggle from "@/src/components/ThemeToggle";

export default function SimulatorPage() {
  const {
    state,
    iniciarExamen,
    responderPregunta,
    continuarTrasFeedback,
    reiniciar,
    calcularResultados,
    preguntaActualData,
    respuestaActual,
    feedbackPendiente,
  } = useSimulator();

  const [showSolutions, setShowSolutions] = useState(false);

  // Estado
  if (state.estado === "config") {
    return (
      <>
        <ThemeToggle />
        <SimulatorConfigForm
          onSubmit={(config: SimulatorConfigType) => iniciarExamen(config)}
        />
      </>
    );
  }

  if (state.estado === "examen" && preguntaActualData) {
    const tieneRespuesta = respuestaActual !== null;
    const modoInmediato = state.config?.modoFeedback === "inmediato";

    return (
      <>
        <ThemeToggle />
        <div>
          <QuestionCard
            key={preguntaActualData.id}
            question={preguntaActualData}
            questionNumber={state.preguntaActual + 1}
            totalQuestions={state.preguntas.length}
            onSubmitAnswer={(answers) => responderPregunta(answers)}
            selectedAnswers={feedbackPendiente?.userAnswers || respuestaActual?.userAnswers || []}
            isAnswered={modoInmediato ? !!feedbackPendiente : tieneRespuesta}
            showFeedback={false}
          />

          {/* Feedback Modal (solo modo inmediato) */}
          {modoInmediato && feedbackPendiente && (
            <ImmediateFeedback
              question={preguntaActualData}
              userAnswers={feedbackPendiente.userAnswers}
              onContinue={continuarTrasFeedback}
              questionNumber={state.preguntaActual + 1}
              totalQuestions={state.preguntas.length}
            />
          )}
        </div>
      </>
    );
  }

  if (state.estado === "resultados") {
    const resultados = calcularResultados();

    if (showSolutions) {
      return (
        <>
          <ThemeToggle />
          <SolutionsPanel
            preguntas={state.preguntas}
            respuestas={state.respuestas}
            onClose={() => setShowSolutions(false)}
          />
        </>
      );
    }

    return (
      <>
        <ThemeToggle />
        <ResultsDashboard
          resultados={resultados}
          onShowSolutions={() => setShowSolutions(true)}
          onRestart={() => reiniciar()}
        />
      </>
    );
  }

  return null;
}
