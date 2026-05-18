"use client";

import { useState, useCallback } from "react";
import type {
  SimulatorState,
  SimulatorConfig,
  Question,
  AnswerRecord,
  ResultadosParciales,
  TopicKey,
  OptionLabel,
} from "@/src/types/simulator";
import { getQuestionBank } from "@/src/data/firstPartialQuestionBank";

export const useSimulator = () => {
  const [state, setState] = useState<SimulatorState>({
    config: null,
    preguntas: [],
    preguntaActual: 0,
    respuestas: [],
    estado: "config",
  });

  const [feedbackPendiente, setFeedbackPendiente] = useState<{
    questionId: string;
    userAnswers: OptionLabel[];
    isCorrect: boolean;
  } | null>(null);

  /**
   * Inicia el simulador con la configuración del usuario
   */
  const iniciarExamen = useCallback((config: SimulatorConfig) => {
    const questionBank = getQuestionBank();
    const preguntas = seleccionarPreguntas(questionBank, config.cantidadPreguntas);

    setState({
      config,
      preguntas,
      preguntaActual: 0,
      respuestas: [],
      estado: "examen",
    });
  }, []);

  /**
   * Evalúa si las respuestas son correctas según el tipo de pregunta
   * Single: debe coincidir exactamente con la única correcta
   * Multiple: debe coincidir exactamente (todo o nada)
   */
  const evaluarRespuesta = (pregunta: Question, respuestas: OptionLabel[]): boolean => {
    if (pregunta.tipo === "single") {
      // Single: respuesta única
      return respuestas.length === 1 && respuestas[0] === pregunta.respuestasCorrectas[0];
    } else {
      // Multiple: todo o nada (conjuntos deben ser idénticos)
      const sortedUser = [...respuestas].sort();
      const sortedCorrect = [...pregunta.respuestasCorrectas].sort();
      return (
        sortedUser.length === sortedCorrect.length &&
        sortedUser.every((r, i) => r === sortedCorrect[i])
      );
    }
  };

  /**
   * Responde la pregunta actual.
   * En modo inmediato: guarda respuesta y muestra feedback (sin avanzar).
   * En modo final: guarda respuesta y avanza a siguiente.
   */
  const responderPregunta = useCallback(
    (respuestas: OptionLabel[]) => {
      const preguntaActual = state.preguntas[state.preguntaActual];
      if (!preguntaActual) return;

      // Si ya está respondida, no hacer nada
      if (feedbackPendiente) return;

      const isCorrect = evaluarRespuesta(preguntaActual, respuestas);

      // Si modo inmediato: guardar feedback pendiente sin avanzar
      if (state.config?.modoFeedback === "inmediato") {
        setFeedbackPendiente({
          questionId: preguntaActual.id,
          userAnswers: respuestas,
          isCorrect,
        });
      } else {
        // Modo final: guardar respuesta y avanzar directamente
        const nuevoRegistro: AnswerRecord = {
          questionId: preguntaActual.id,
          userAnswers: respuestas,
          isCorrect,
          tema: preguntaActual.tema,
        };

        const nuevasRespuestas = [...state.respuestas, nuevoRegistro];
        const esÚltimaPregunta =
          state.preguntaActual === state.preguntas.length - 1;

        setState((prev: SimulatorState) => ({
          ...prev,
          respuestas: nuevasRespuestas,
          preguntaActual: esÚltimaPregunta
            ? prev.preguntaActual
            : prev.preguntaActual + 1,
          estado: esÚltimaPregunta ? "resultados" : "examen",
        }));
      }
    },
    [state.preguntaActual, state.preguntas, state.respuestas, state.config?.modoFeedback, feedbackPendiente]
  );

  /**
   * Continúa tras ver el feedback (solo modo inmediato)
   * Guarda la respuesta en el registro y avanza a siguiente pregunta/resultados
   */
  const continuarTrasFeedback = useCallback(() => {
    if (!feedbackPendiente) return;

    const preguntaActual = state.preguntas[state.preguntaActual];
    if (!preguntaActual) return;

    const nuevoRegistro: AnswerRecord = {
      questionId: feedbackPendiente.questionId,
      userAnswers: feedbackPendiente.userAnswers,
      isCorrect: feedbackPendiente.isCorrect,
      tema: preguntaActual.tema,
    };

    const nuevasRespuestas = [...state.respuestas, nuevoRegistro];
    const esÚltimaPregunta =
      state.preguntaActual === state.preguntas.length - 1;

    setState((prev: SimulatorState) => ({
      ...prev,
      respuestas: nuevasRespuestas,
      preguntaActual: esÚltimaPregunta
        ? prev.preguntaActual
        : prev.preguntaActual + 1,
      estado: esÚltimaPregunta ? "resultados" : "examen",
    }));

    setFeedbackPendiente(null);
  }, [feedbackPendiente, state.preguntaActual, state.preguntas, state.respuestas]);

  /**
   * Reinicia el simulador desde cero
   */
  const reiniciar = useCallback(() => {
    setState({
      config: null,
      preguntas: [],
      preguntaActual: 0,
      respuestas: [],
      estado: "config",
    });
  }, []);

  /**
   * Calcula los resultados finales
   */
  const calcularResultados = useCallback((): ResultadosParciales => {
    const aciertos = state.respuestas.filter((r: AnswerRecord) => r.isCorrect).length;
    const errores = state.respuestas.length - aciertos;
    const porcentaje =
      state.respuestas.length > 0
        ? Math.round((aciertos / state.respuestas.length) * 100)
        : 0;

    // Evaluación cualitativa según porcentaje
    let evaluación = "Insuficiente";
    if (porcentaje >= 90) evaluación = "Excelente";
    else if (porcentaje >= 80) evaluación = "Muy Bien";
    else if (porcentaje >= 70) evaluación = "Bien";
    else if (porcentaje >= 60) evaluación = "Aceptable";
    else if (porcentaje >= 50) evaluación = "Desaprobado";

    // Desglose temático
    const desgloseTemático: Record<TopicKey, { correctas: number; total: number }> = {} as Record<
      TopicKey,
      { correctas: number; total: number }
    >;

    const temas: TopicKey[] = [
      "sdlc",
      "ingeniería_requisitos",
      "adquisición_conocimiento",
      "extracción_educción",
      "técnicas_educción",
      "fuentes_información",
      "requisitos_rf_rnf",
      "lenguaje_natural_formal",
      "verificación_validación",
      "ieee_830",
      "reglas_dominio",
    ];

    temas.forEach((tema: TopicKey) => {
      desgloseTemático[tema] = {
        correctas: 0,
        total: 0,
      };
    });

    state.respuestas.forEach((respuesta: AnswerRecord) => {
      if (desgloseTemático[respuesta.tema]) {
        desgloseTemático[respuesta.tema].total += 1;
        if (respuesta.isCorrect) {
          desgloseTemático[respuesta.tema].correctas += 1;
        }
      }
    });

    return {
      totalPreguntas: state.respuestas.length,
      aciertos,
      errores,
      porcentaje,
      evaluación,
      desgloseTemático,
    };
  }, [state.respuestas]);

  /**
   * Obtiene la pregunta actual
   */
  const preguntaActualData = state.preguntas[state.preguntaActual] || null;

  /**
   * Indica si hay una respuesta para la pregunta actual
   */
  const respuestaActual =
    state.respuestas.find(
      (r: AnswerRecord) => r.questionId === preguntaActualData?.id
    ) || null;

  return {
    state,
    iniciarExamen,
    responderPregunta,
    continuarTrasFeedback,
    reiniciar,
    calcularResultados,
    preguntaActualData,
    respuestaActual,
    feedbackPendiente,
  };
};

/**
 * Selecciona aleatoriamente N preguntas del banco, manteniendo distribucion temática
 */
function seleccionarPreguntas(
  questionBank: Question[],
  cantidad: number
): Question[] {
  // Shuffle array
  const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
  
  // Tomar los primeros N
  return shuffled.slice(0, cantidad);
}
