"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Question, Option, OptionLabel } from "@/src/types/simulator";
import { cn } from "@/lib/utils";

interface ImmediateFeedbackProps {
  question: Question;
  userAnswers: OptionLabel[];
  onContinue: () => void;
  questionNumber: number;
  totalQuestions: number;
}

const ImmediateFeedback = ({
  question,
  userAnswers,
  onContinue,
  questionNumber,
  totalQuestions,
}: ImmediateFeedbackProps) => {
  // Evaluar si es correcta según el tipo
  const isCorrect =
    question.tipo === "single"
      ? userAnswers.length === 1 &&
        userAnswers[0] === question.respuestasCorrectas[0]
      : JSON.stringify([...userAnswers].sort()) ===
        JSON.stringify([...question.respuestasCorrectas].sort());

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  const correctIcon = {
    hidden: { scale: 0, rotate: -20 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
        delay: 0.2,
      },
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <motion.div
          className="bg-white rounded-lg shadow-2xl max-w-4xl w-full overflow-hidden my-8"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Header */}
          <motion.div
            className={cn(
              "p-6 text-white flex items-center gap-3 sticky top-0",
              isCorrect ? "bg-green-500" : "bg-red-500"
            )}
            variants={headerVariants}
          >
            <motion.span
              className="text-3xl"
              variants={correctIcon}
            >
              {isCorrect ? "✓" : "✗"}
            </motion.span>
            <h3 className="text-2xl font-bold">
              {isCorrect ? "¡Respuesta Correcta!" : "Respuesta Incorrecta"}
            </h3>
          </motion.div>

          {/* Content - con scroll interno */}
          <motion.div
            className="p-6 space-y-4 max-h-[calc(90vh-200px)] overflow-y-auto"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tus respuestas */}
            <motion.div variants={itemVariants}>
              <p className="text-sm text-gray-500 mb-2 font-medium">Tus respuestas:</p>
              <div className="bg-gray-100 p-3 rounded-lg">
                <p className="font-semibold text-gray-900">
                  {userAnswers.length === 0
                    ? "Ninguna"
                    : userAnswers.map((label) => {
                        const option = question.opciones.find((o: Option) => o.label === label);
                        return `${label}`;
                      }).join(", ")}
                </p>
                {userAnswers.length > 0 && (
                  <div className="text-xs text-gray-600 mt-2 space-y-1">
                    {userAnswers.map((label) => {
                      const option = question.opciones.find((o: Option) => o.label === label);
                      return (
                        <div key={label}>
                          <strong>{label}:</strong> {option?.text}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Respuestas correctas */}
            {!isCorrect && (
              <motion.div variants={itemVariants}>
                <p className="text-sm text-gray-500 mb-2 font-medium">Respuestas correctas:</p>
                <div className="bg-green-100 p-3 rounded-lg border border-green-300">
                  <p className="font-semibold text-green-900">
                    {question.respuestasCorrectas.join(", ")}
                  </p>
                  <div className="text-xs text-green-700 mt-2 space-y-1">
                    {question.respuestasCorrectas.map((label: OptionLabel) => {
                      const option = question.opciones.find((o: Option) => o.label === label);
                      return (
                        <div key={label}>
                          <strong>{label}:</strong> {option?.text}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Justification */}
            <motion.div
              variants={itemVariants}
              className="bg-blue-50 border border-blue-200 rounded-lg p-4"
            >
              <h4 className="font-semibold text-blue-900 mb-2">Justificación:</h4>
              <p className="text-sm text-blue-800 leading-relaxed">
                {question.justificación}
              </p>
            </motion.div>

            {/* Progress */}
            <motion.div variants={itemVariants}>
              <div className="flex justify-between text-xs text-gray-600 mb-2">
                <span className="font-medium">Progreso</span>
                <span>
                  {questionNumber} de {totalQuestions}
                </span>
              </div>
              <motion.div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <motion.div
                  className={cn(
                    "h-2 rounded-full",
                    isCorrect ? "bg-green-500" : "bg-red-500"
                  )}
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(questionNumber / totalQuestions) * 100}%`,
                  }}
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            </motion.div>

            {/* Continue Button */}
            <motion.button
              onClick={onContinue}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "w-full py-3 px-4 rounded-lg font-semibold text-white transition-all mt-2",
                isCorrect
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              )}
            >
              {questionNumber === totalQuestions ? "Ver Resultados" : "Siguiente Pregunta"}
            </motion.button>
          </motion.div>

          {/* Footer Button - Sticky en el fondo */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
            <motion.button
              onClick={onContinue}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "w-full py-3 px-4 rounded-lg font-semibold text-white transition-all",
                isCorrect
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              )}
            >
              {questionNumber === totalQuestions ? "Ver Resultados" : "Siguiente Pregunta"}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ImmediateFeedback;
