export type TopicKey = 
  | "sdlc"
  | "ingeniería_requisitos"
  | "adquisición_conocimiento"
  | "extracción_educción"
  | "técnicas_educción"
  | "fuentes_información"
  | "requisitos_rf_rnf"
  | "lenguaje_natural_formal"
  | "verificación_validación"
  | "ieee_830"
  | "reglas_dominio";

export type QuestionType = "single" | "multiple";
export type OptionLabel = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J";

export interface Option {
  label: OptionLabel;
  text: string;
}

export interface Question {
  id: string;
  enunciado: string;
  opciones: Option[];
  tipo: QuestionType; // "single" (una correcta) o "multiple" (varias correctas)
  respuestasCorrectas: OptionLabel[]; // array ahora para soportar ambos
  tema: TopicKey;
  dificultad: "fácil" | "media" | "difícil";
  esOficial: boolean;
  justificación: string;
}

export interface AnswerRecord {
  questionId: string;
  userAnswers: OptionLabel[]; // array para soportar múltiples selecciones
  isCorrect: boolean; // true si las respuestas coinciden exactamente (todo o nada para múltiples)
  tema: TopicKey;
}

export type FeedbackMode = "inmediato" | "final";

export interface SimulatorConfig {
  cantidadPreguntas: 15 | 25 | 50;
  modoFeedback: FeedbackMode;
}

export interface SimulatorState {
  config: SimulatorConfig | null;
  preguntas: Question[];
  preguntaActual: number;
  respuestas: AnswerRecord[];
  estado: "config" | "examen" | "resultados";
}

export interface ResultadosParciales {
  totalPreguntas: number;
  aciertos: number;
  errores: number;
  porcentaje: number;
  evaluación: string;
  desgloseTemático: Record<TopicKey, { correctas: number; total: number }>;
}
