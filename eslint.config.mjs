import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

/**
 * eslint-config-next ya publica configuración plana, así que se importa
 * directamente (sin FlatCompat).
 *
 * @type {import('eslint').Linter.Config[]}
 */
const config = [
  { ignores: [".next/**", "node_modules/**", ".data/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  ...nextTypeScript,
];

export default config;
