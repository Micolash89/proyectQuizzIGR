"use client";

import { motion } from "framer-motion";
import type { ResultadosParciales, TopicKey } from "@/src/types/simulator";
import { cn } from "@/lib/utils";

interface ResultsDashboardProps {
  resultados: ResultadosParciales;
  onShowSolutions: () => void;
  onRestart: () => void;
}

const ResultsDashboard = ({
  resultados,
  onShowSolutions,
  onRestart,
}: ResultsDashboardProps) => {
  const getEvaluationColor = (
    porcentaje: number
  ): "green" | "yellow" | "orange" | "red" => {
    if (porcentaje >= 80) return "green";
    if (porcentaje >= 70) return "yellow";
    if (porcentaje >= 60) return "orange";
    return "red";
  };

  const color = getEvaluationColor(resultados.porcentaje);

  const topicNames: Record<TopicKey, string> = {
    sdlc: "Ciclo de Vida de Software",
    ingeniería_requisitos: "Ingeniería de Requisitos",
    adquisición_conocimiento: "Adquisición de Conocimiento",
    extracción_educción: "Extracción vs Educción",
    técnicas_educción: "Técnicas de Educción",
    fuentes_información: "Fuentes de Información",
    requisitos_rf_rnf: "RF/RNF",
    lenguaje_natural_formal: "Lenguaje Natural/Formal",
    verificación_validación: "Verificación/Validación",
    ieee_830: "IEEE 830",
    reglas_dominio: "Reglas de Dominio",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  const scoreVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: 0.1,
      },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.15 + i * 0.1,
        duration: 0.4,
      },
    }),
  };

  return (
    <motion.div
      className="min-h-screen bg-background p-4 py-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="max-w-4xl mx-auto" variants={containerVariants}>
        {/* Main Score Card */}
        <motion.div
          variants={scoreVariants}
          className={cn(
            "rounded-lg border-2 p-8 mb-8 text-center",
            {
              "bg-green-500/10 dark:bg-green-500/20 border-green-500": color === "green",
              "bg-yellow-500/10 dark:bg-yellow-500/20 border-yellow-500": color === "yellow",
              "bg-orange-500/10 dark:bg-orange-500/20 border-orange-500": color === "orange",
              "bg-destructive/10 dark:bg-destructive/20 border-destructive": color === "red",
            }
          )}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring" as const, stiffness: 80, damping: 15, delay: 0.2 }}
          >
            <h1
              className={cn("text-5xl font-bold mb-4", {
                "text-green-700 dark:text-green-400": color === "green",
                "text-yellow-700 dark:text-yellow-400": color === "yellow",
                "text-orange-700 dark:text-orange-400": color === "orange",
                "text-destructive dark:text-destructive/80": color === "red",
              })}
            >
              {resultados.porcentaje}%
            </h1>
          </motion.div>
          <motion.p
            className={cn("text-xl font-semibold mb-2", {
              "text-green-700 dark:text-green-400": color === "green",
              "text-yellow-700 dark:text-yellow-400": color === "yellow",
              "text-orange-700 dark:text-orange-400": color === "orange",
              "text-destructive dark:text-destructive/80": color === "red",
            })}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            {resultados.evaluación}
          </motion.p>
          <motion.p
            className={cn("text-sm", {
              "text-green-700 dark:text-green-400": color === "green",
              "text-yellow-700 dark:text-yellow-400": color === "yellow",
              "text-orange-700 dark:text-orange-400": color === "orange",
              "text-destructive dark:text-destructive/80": color === "red",
            })}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            {resultados.aciertos} correctas de {resultados.totalPreguntas}{" "}
            preguntas
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              value: resultados.aciertos,
              label: "Respuestas Correctas",
              color: "text-green-600 dark:text-green-400",
            },
            {
              value: resultados.errores,
              label: "Respuestas Incorrectas",
              color: "text-destructive dark:text-destructive/80",
            },
            {
              value: resultados.totalPreguntas,
              label: "Total de Preguntas",
              color: "text-primary dark:text-primary/90",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="bg-card rounded-lg p-6 shadow-md text-center border border-border"
              custom={i}
              variants={statVariants}
            >
              <motion.div
                className={cn("text-4xl font-bold mb-2", stat.color)}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 15,
                  delay: 0.3 + i * 0.1,
                }}
              >
                {stat.value}
              </motion.div>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Topic Breakdown */}
        <motion.div
          variants={itemVariants}
          className="bg-card rounded-lg shadow-md p-6 mb-8 border border-border"
        >
          <h2 className="text-xl font-bold text-foreground mb-6">
            Desglose por Tema
          </h2>
          <div className="space-y-4">
            {Object.entries(resultados.desgloseTemático).map(([tema, stats], index) => {
              const topicStats = stats as { correctas: number; total: number };
              if (topicStats.total === 0) return null;
              const porcentajeLocal =
                topicStats.total > 0
                  ? Math.round((topicStats.correctas / topicStats.total) * 100)
                  : 0;
              return (
                <motion.div
                  key={tema}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-foreground">
                      {topicNames[tema as TopicKey]}
                    </label>
                    <span className="text-sm font-bold text-primary">
                      {topicStats.correctas}/{topicStats.total} ({porcentajeLocal}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden border border-border">
                    <motion.div
                      className="bg-primary h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${porcentajeLocal}%` }}
                      transition={{
                        delay: 0.5 + index * 0.05,
                        duration: 0.6,
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          className="flex gap-4"
          variants={itemVariants}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <motion.button
            onClick={onShowSolutions}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-6 rounded-lg transition-all"
          >
            Ver Soluciones Completas
          </motion.button>
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-card border-2 border-primary text-primary hover:bg-primary/10 dark:hover:bg-primary/20 font-semibold py-3 px-6 rounded-lg transition-all"
          >
            Hacer Otro Examen
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ResultsDashboard;
