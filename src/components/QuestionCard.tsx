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

  // Sincronizar localSelected cuando cambia la pregunta (por key)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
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
      className="min-h-screen bg-background p-4 flex items-center justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.div className="bg-card rounded-lg shadow-xl max-w-2xl w-full overflow-hidden border border-border">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              Pregunta {questionNumber} de {totalQuestions}
            </h2>
            <motion.div
              className="text-sm bg-primary/80 px-3 py-1 rounded-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {question.tema}
            </motion.div>
          </div>
          <motion.div className="w-full bg-primary/50 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-accent h-2 rounded-full"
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
            className="text-2xl font-bold text-foreground mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {question.enunciado}
          </motion.h3>

          {/* Help text for multiple */}
          {!isSingle && !isAnswered && (
            <motion.p
              className="text-sm text-primary mb-4 font-medium"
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
                    "w-full p-4 text-left rounded-lg transition-all cursor-pointer border-2",
                    isAnswered
                      ? "cursor-default"
                      : "cursor-pointer hover:border-primary/50",
                    isSelected && isAnswered && isCorrectOption
                      ? "border-green-500 bg-green-500/10 dark:bg-green-500/20"
                      : isSelected && isAnswered && !isCorrectOption
                        ? "border-destructive bg-destructive/10 dark:bg-destructive/20"
                        : isSelected && !isAnswered
                          ? "border-primary bg-primary/10 dark:bg-primary/20"
                          : isCorrectOption && isAnswered
                            ? "border-green-500 bg-green-500/10 dark:bg-green-500/20"
                            : "border-border bg-card"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {isSingle ? (
                      // Radio button for single
                      <div
                        className={cn(
                          "mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                          isSelected ? "border-primary bg-primary" : "border-border"
                        )}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                        )}
                      </div>
                    ) : (
                      // Checkbox for multiple
                      <div
                        className={cn(
                          "mt-1 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0",
                          isSelected ? "border-primary bg-primary" : "border-border"
                        )}
                      >
                        {isSelected && (
                          <svg
                            className="w-3 h-3 text-primary-foreground"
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
                      <span className="font-bold text-primary mr-2">
                        {option.label}.
                      </span>
                      <span className="text-foreground">{option.text}</span>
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
                "p-4 rounded-lg border",
                isCorrect
                  ? "bg-green-500/10 dark:bg-green-500/20 border-green-500"
                  : "bg-destructive/10 dark:bg-destructive/20 border-destructive"
              )}
            >
              <h4
                className={cn(
                  "font-bold mb-2",
                  isCorrect ? "text-green-700 dark:text-green-400" : "text-destructive dark:text-destructive/80"
                )}
              >
                {isCorrect ? "✓ Respuesta Correcta" : "✗ Respuesta Incorrecta"}
              </h4>
              <p className={cn(isCorrect ? "text-green-600 dark:text-green-400" : "text-destructive dark:text-destructive/70")}>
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
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-all active:scale-95"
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
