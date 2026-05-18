"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { Question, Option, OptionLabel } from "@/src/types/simulator";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onSubmitAnswer: (answers: OptionLabel[]) => void;
  selectedAnswers?: OptionLabel[];
  isAnswered?: boolean;
  showFeedback?: boolean;
}

const QuestionCard = ({
  question,
  questionNumber,
  totalQuestions,
  onSubmitAnswer,
  selectedAnswers = [],
  isAnswered = false,
  showFeedback = false,
}: QuestionCardProps) => {
  const [localSelected, setLocalSelected] = useState<OptionLabel[]>(selectedAnswers);
  const isSingle = question.tipo === "single";

  // Sincronizar localSelected cuando cambia la pregunta (por key) o selectedAnswers
  useEffect(() => {
    setLocalSelected(selectedAnswers);
  }, [question.id, selectedAnswers]);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  const optionVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.05 + i * 0.05,
        duration: 0.3,
      },
    }),
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.98,
    },
  };

  const feedbackVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.3 },
    },
  };

  const handleSelectOption = (label: OptionLabel) => {
    if (isAnswered) return;

    if (isSingle) {
      // Single: reemplazar selección
      setLocalSelected([label]);
      // Auto-submit para single
      onSubmitAnswer([label]);
    } else {
      // Multiple: toggle
      setLocalSelected((prev) =>
        prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
      );
    }
  };

  const handleSubmitMultiple = () => {
    if (localSelected.length === 0 || isAnswered) return;
    onSubmitAnswer(localSelected);
  };

  const isCorrect =
    question.tipo === "single"
      ? localSelected.length === 1 &&
        localSelected[0] === question.respuestasCorrectas[0]
      : JSON.stringify([...localSelected].sort()) ===
        JSON.stringify([...question.respuestasCorrectas].sort());

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div className="bg-white rounded-lg shadow-xl max-w-2xl w-full overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 text-white p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              Pregunta {questionNumber} de {totalQuestions}
            </h2>
            <motion.div
              className="text-sm bg-indigo-700 px-3 py-1 rounded-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {question.tema}
            </motion.div>
          </div>
          <motion.div className="w-full bg-indigo-500 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-green-400 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{
                width: `${(questionNumber / totalQuestions) * 100}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        </div>

        {/* Question */}
        <div className="p-8">
          <motion.h3
            className="text-2xl font-bold text-gray-900 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {question.enunciado}
          </motion.h3>

          {/* Help text for multiple */}
          {!isSingle && !isAnswered && (
            <motion.p
              className="text-sm text-blue-600 mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              ✓ Seleccioná una o más opciones
            </motion.p>
          )}

          {/* Options */}
          <div className="space-y-3 mb-8">
            {question.opciones.map((option: Option, index: number) => {
              const isSelected = localSelected.includes(option.label);
              const isCorrectOption = question.respuestasCorrectas.includes(option.label);

              return (
                <motion.div
                  key={option.label}
                  custom={index}
                  variants={optionVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={!isAnswered ? "hover" : ""}
                  whileTap={!isAnswered ? "tap" : ""}
                  onClick={() => handleSelectOption(option.label)}
                  className={cn(
                    "w-full p-4 text-left rounded-lg transition-all cursor-pointer",
                    isSingle ? "border-2" : "border-2",
                    isAnswered
                      ? "cursor-default"
                      : "cursor-pointer hover:border-indigo-300",
                    isSelected && isAnswered && isCorrectOption
                      ? "border-green-500 bg-green-50"
                      : isSelected && isAnswered && !isCorrectOption
                        ? "border-red-500 bg-red-50"
                        : isSelected && !isAnswered
                          ? "border-indigo-500 bg-indigo-50"
                          : isCorrectOption && isAnswered
                            ? "border-green-500 bg-green-50"
                            : "border-gray-200 bg-white"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {isSingle ? (
                      // Radio button for single
                      <div
                        className={cn(
                          "mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                          isSelected ? "border-indigo-600 bg-indigo-600" : "border-gray-300"
                        )}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                    ) : (
                      // Checkbox for multiple
                      <div
                        className={cn(
                          "mt-1 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0",
                          isSelected ? "border-indigo-600 bg-indigo-600" : "border-gray-300"
                        )}
                      >
                        {isSelected && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                    )}
                    <div className="flex-1">
                      <span className="font-bold text-indigo-600 mr-2">
                        {option.label}.
                      </span>
                      <span className="text-gray-900">{option.text}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Feedback */}
          {showFeedback && localSelected.length > 0 && (
            <motion.div
              variants={feedbackVariants}
              initial="hidden"
              animate="visible"
              className={cn(
                "p-4 rounded-lg",
                isCorrect
                  ? "bg-green-100 border border-green-300"
                  : "bg-red-100 border border-red-300"
              )}
            >
              <h4
                className={cn(
                  "font-bold mb-2",
                  isCorrect ? "text-green-800" : "text-red-800"
                )}
              >
                {isCorrect ? "✓ Respuesta Correcta" : "✗ Respuesta Incorrecta"}
              </h4>
              <p className={cn(isCorrect ? "text-green-700" : "text-red-700")}>
                {question.justificación}
              </p>
            </motion.div>
          )}

          {/* Navigation / Submit */}
          {!isSingle && !isAnswered && localSelected.length > 0 && (
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={handleSubmitMultiple}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition-all active:scale-95"
              >
                Verificar Respuesta
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default QuestionCard;
