# AGENTS.md — AI Exam Simulator

> Guía técnica para agentes de IA que trabajen en este proyecto.
> Este archivo cubre **exclusivamente** stack, arquitectura y convenciones de código.
> La lógica de dominio (prompts, materias, flujo del simulador) vive en archivos separados.

---

## Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js última versión estable (App Router) |
| Lenguaje | TypeScript (strict mode) |
| Package manager | **pnpm** (no usar npm ni yarn) |
| Estilos | Tailwind CSS v4 |
| Runtime | Node.js 20+ |

### Comandos principales

```bash
pnpm dev          # desarrollo local
pnpm build        # build de producción
pnpm lint         # ESLint
pnpm type-check   # tsc --noEmit
```

> ⚠️ Nunca corras `npm install` ni `yarn add`. Siempre `pnpm add`.

---

## Convenciones de TypeScript

- `strict: true` en `tsconfig.json` — siempre.
- Tipar todas las props de componentes con `interface`, no `type` (salvo uniones/intersecciones).
- No usar `any`. Si es necesario escapar, usar `unknown` + type guard.
- Los tipos compartidos van en `src/types/`.

```ts
// ✅ Correcto
interface SimulatorMessage {
  role: "user" | "assistant";
  content: string;
}

// ❌ Evitar
const messages: any[] = [];
```

---

## Convenciones de componentes

- Componentes funcionales con arrow functions y `export default` al final del archivo.
- Props siempre tipadas con `interface ComponentNameProps`.
- Un componente por archivo. El nombre del archivo = nombre del componente (PascalCase).
- `"use client"` solo cuando sea estrictamente necesario (event handlers, hooks de estado/efecto). Preferir Server Components.

```tsx
// ✅ Estructura estándar de componente
interface QuestionCardProps {
  question: string;
  options: string[];
  onAnswer: (option: string) => void;
}

const QuestionCard = ({ question, options, onAnswer }: QuestionCardProps) => {
  return (
    // ...
  );
};

export default QuestionCard;
```

---

## Principios SOLID aplicados al proyecto

| Principio | Aplicación concreta |
|---|---|
| **S** — Single Responsibility | Cada componente/hook tiene una sola razón para cambiar |
| **O** — Open/Closed | Extender comportamiento con props/composition, no modificar el componente base |
| **L** — Liskov | Los componentes de `ui/` deben poder usarse en cualquier contexto sin romper nada |
| **I** — Interface Segregation | No pasar props que el componente no usa; dividir interfaces grandes |
| **D** — Dependency Inversion | Los componentes dependen de interfaces/tipos, no de implementaciones concretas |

---

## Manejo de estado

- Estado local → `useState` / `useReducer`.
- Estado del simulador (sesión actual, respuestas, puntaje) → custom hook en `src/hooks/useSimulator.ts`.
- No usar librerías de estado global (Zustand, Redux) salvo que la complejidad lo justifique. Consultar antes de agregar.

---

## Server Actions

- Usar **Server Actions** para toda lógica del servidor. No crear Route Handlers (`/api/...`) salvo necesidad muy específica.
- Las actions van en archivos con `"use server"` al tope, o con la directiva inline en la función.
- Siempre tipar el retorno de una action con un objeto de resultado estructurado:

```ts
"use server";

interface ActionResult<T> {
  data?: T;
  error?: string;
}

export async function myAction(input: string): Promise<ActionResult<string>> {
  try {
    // lógica server-side
    return { data: result };
  } catch (e) {
    return { error: "Descripción del error" };
  }
}
```

- En el cliente, manejar siempre los estados `pending`, `error` y `success`. Usar `useActionState` o `useTransition` según el caso.

---

## Manejo de errores

- Las Server Actions devuelven siempre un objeto tipado, nunca lanzan excepciones al cliente.
- En el cliente, manejar siempre los estados `loading`, `error` y `success` en los componentes que invocan actions.

---

## Estilos — Tailwind CSS v4

- Customizaciones de tema en el bloque `@theme` del CSS global, no en `tailwind.config`.
- Usar `cn()` (de `clsx` + `tailwind-merge`) para clases condicionales.
- No escribir CSS custom salvo que Tailwind no pueda resolverlo.

```ts
// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## Archivos que el agente NO debe tocar sin instrucción explícita

- `.env.local` — variables de entorno sensibles.
- `src/app/layout.tsx` — estructura raíz de la app.
- Cualquier archivo de configuración de linting/formatting (`.eslintrc`, `prettier.config`).

---

## Qué NO hace este archivo

- **No define el prompt del simulador.** Eso vive en el componente/hook correspondiente o en un archivo de configuración de dominio separado.
- **No define las materias ni los temas.** El usuario los inyecta en runtime.
- **No define reglas de UI/diseño.** Eso está en `DESIGN.md`.