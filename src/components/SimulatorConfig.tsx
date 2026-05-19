"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";
import type { SimulatorConfig } from "@/src/types/simulator";
import { cn } from "@/lib/utils";

interface SimulatorConfigProps {
  onSubmit: (config: SimulatorConfig) => void;
  isLoading?: boolean;
}

const SimulatorConfigForm = ({
  onSubmit,
  isLoading = false,
}: SimulatorConfigProps) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const config: SimulatorConfig = {
      cantidadPreguntas: parseInt(
        formData.get("cantidadPreguntas") as string
      ) as 15 | 25 | 50,
      modoFeedback: (formData.get("modoFeedback") as string) as
        | "inmediato"
        | "final",
    };

    onSubmit(config);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const formSectionVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.1 + i * 0.1,
        duration: 0.3,
      },
    }),
  };

  const optionVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.2 + i * 0.05,
        duration: 0.3,
      },
    }),
    hover: {
      x: 4,
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-background flex items-center justify-center p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="bg-card rounded-lg shadow-xl p-8 max-w-md w-full border border-border"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-3xl font-bold text-foreground mb-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          Simulador IGR
        </motion.h1>
        <motion.p
          className="text-muted-foreground mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          Introducción a la Gestión de Requisitos - 1er Parcial
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Cantidad de preguntas */}
          <motion.fieldset
            className="space-y-3"
            custom={0}
            variants={formSectionVariants}
          >
            <legend className="text-sm font-semibold text-foreground">
              Cantidad de Preguntas
            </legend>
            <div className="space-y-2">
              {[
                { value: "15", label: "15 preguntas" },
                { value: "25", label: "25 preguntas" },
                { value: "50", label: "50 preguntas (o todas si hay menos)" },
              ].map((option, i) => (
                <motion.label
                  key={option.value}
                  className="flex items-center cursor-pointer"
                  custom={i}
                  variants={optionVariants}
                  whileHover="hover"
                >
                  <input
                    type="radio"
                    name="cantidadPreguntas"
                    value={option.value}
                    defaultChecked={option.value === "15"}
                    className="h-4 w-4 text-primary focus:ring-primary border-input cursor-pointer"
                  />
                  <span className="ml-3 text-foreground">{option.label}</span>
                </motion.label>
              ))}
            </div>
          </motion.fieldset>

          {/* Modo de Feedback */}
          <motion.fieldset
            className="space-y-3"
            custom={1}
            variants={formSectionVariants}
          >
            <legend className="text-sm font-semibold text-foreground">
              Modo de Feedback
            </legend>
            <div className="space-y-2">
              {[
                {
                  value: "inmediato",
                  label: "Inmediato",
                  desc: "Recibe corrección después de cada respuesta",
                },
                {
                  value: "final",
                  label: "Final",
                  desc: "Solo ver resultados al terminar el examen",
                },
              ].map((option, i) => (
                <motion.label
                  key={option.value}
                  className="flex items-center cursor-pointer"
                  custom={i}
                  variants={optionVariants}
                  whileHover="hover"
                >
                  <input
                    type="radio"
                    name="modoFeedback"
                    value={option.value}
                    defaultChecked={option.value === "inmediato"}
                    className="h-4 w-4 text-primary focus:ring-primary border-input cursor-pointer"
                  />
                  <span className="ml-3 text-foreground">
                    {option.label}
                    <span className="block text-xs text-muted-foreground">
                      {option.desc}
                    </span>
                  </span>
                </motion.label>
              ))}
            </div>
          </motion.fieldset>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            custom={2}
            variants={formSectionVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full py-3 px-4 rounded-lg font-semibold text-primary-foreground transition-all",
              isLoading
                ? "bg-muted cursor-not-allowed"
                : "bg-primary hover:opacity-90"
            )}
          >
            {isLoading ? "Iniciando..." : "Iniciar Examen"}
          </motion.button>
        </motion.form>

        <motion.div
          className="mt-8 pt-6 border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        >
          <p className="text-xs text-muted-foreground text-center">
            Examen basado en la teoría del 1er parcial de IGR
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SimulatorConfigForm;
