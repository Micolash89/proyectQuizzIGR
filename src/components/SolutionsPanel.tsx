"use client";

import { motion } from "framer-motion";
import type { Question, AnswerRecord, Option, OptionLabel } from "@/src/types/simulator";
import { cn } from "@/lib/utils";

interface SolutionsPanelProps {
  preguntas: Question[];
  respuestas: AnswerRecord[];
  onClose: () => void;
}

const SolutionsPanel = ({
  preguntas,
  respuestas,
  onClose,
}: SolutionsPanelProps) => {
  const containerVariants = {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-8"
          variants={itemVariants}
        >
          <h1 className="text-3xl font-bold text-gray-900">
            Soluciones Completas
          </h1>
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white hover:bg-gray-100 text-gray-900 font-semibold py-2 px-4 rounded-lg transition-all border border-gray-300"
          >
            Cerrar
          </motion.button>
        </motion.div>

        {/* Solutions List */}
        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {preguntas.map((pregunta, index) => {
            const respuesta = respuestas.find(
              (r) => r.questionId === pregunta.id
            );
            const esCorrecta = respuesta?.isCorrect ?? false;

            return (
              <motion.div
                key={pregunta.id}
                variants={itemVariants}
                whileHover={{ scale: 1.01 }}
                className={cn(
                  "rounded-lg border-2 p-6 cursor-default",
                  esCorrecta
                    ? "bg-green-50 border-green-200"
                    : "bg-red-50 border-red-200"
                )}
              >
                {/* Question Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Pregunta {index + 1}
                    </h3>
                    <p className="text-gray-800">{pregunta.enunciado}</p>
                  </div>
                  <motion.div
                    className="ml-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <span
                      className={cn(
                        "inline-block px-3 py-1 rounded-full text-sm font-semibold",
                        esCorrecta
                          ? "bg-green-200 text-green-800"
                          : "bg-red-200 text-red-800"
                      )}
                    >
                      {esCorrecta ? "✓ Correcta" : "✗ Incorrecta"}
                    </span>
                  </motion.div>
                </div>

                {/* Options */}
                <div className="mb-6 space-y-2">
                  <p className="text-sm font-semibold text-gray-600 mb-3">
                    Opciones:
                  </p>
                  {pregunta.opciones.map((option: Option, optionIndex) => {
                    const isUserAnswer =
                      respuesta?.userAnswers.includes(option.label) ?? false;
                    const isCorrectAnswer =
                      pregunta.respuestasCorrectas.includes(option.label);

                    return (
                      <motion.div
                        key={option.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.15 + index * 0.05 + optionIndex * 0.02,
                          duration: 0.3,
                        }}
                        className={cn(
                          "p-3 rounded-lg border-2",
                          isUserAnswer && isCorrectAnswer
                            ? "bg-green-100 border-green-300"
                            : isUserAnswer && !isCorrectAnswer
                              ? "bg-red-100 border-red-300"
                              : isCorrectAnswer
                                ? "bg-green-100 border-green-300"
                                : "bg-white border-gray-200"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-bold text-lg">
                            {option.label}.
                          </span>
                          <div className="flex-1">
                            <p className="text-gray-900">{option.text}</p>
                            {isUserAnswer && isCorrectAnswer && (
                              <p className="text-xs text-green-700 font-semibold mt-1">
                                ✓ Tu respuesta (correcta)
                              </p>
                            )}
                            {isUserAnswer && !isCorrectAnswer && (
                              <p className="text-xs text-red-700 font-semibold mt-1">
                                ✗ Tu respuesta (incorrecta)
                              </p>
                            )}
                            {!isUserAnswer && isCorrectAnswer && (
                              <p className="text-xs text-green-700 font-semibold mt-1">
                                ✓ Respuesta correcta
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Justification */}
                <motion.div
                  className="bg-white rounded-lg p-4 border border-gray-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                >
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Justificación:
                  </h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {pregunta.justificación}
                  </p>
                </motion.div>

                {/* Metadata */}
                <div className="mt-4 flex gap-4 text-xs text-gray-600">
                  <span>Tema: {pregunta.tema}</span>
                  <span>Dificultad: {pregunta.dificultad}</span>
                  <span>
                    {pregunta.esOficial ? "Oficial" : "Generada"}
                  </span>
                  <span>Tipo: {pregunta.tipo === "single" ? "Única" : "Múltiple"}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Close Button */}
        <motion.div
          className="mt-8 text-center"
          variants={itemVariants}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-lg transition-all"
          >
            Volver a Resultados
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SolutionsPanel;
