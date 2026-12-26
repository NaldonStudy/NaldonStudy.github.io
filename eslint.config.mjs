import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

const nodeGlobals = {
  process: "readonly",
  console: "readonly",
  Buffer: "readonly",
  URL: "readonly",
};

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      ".next/**",
      "out/**",
      "temp_*/**",
      "next-env.d.ts",
      ".gemini/**",
      "public/**",
      // shadcn이 생성한 코드라 직접 고치지 않는다.
      "components/ui/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs}"],
    languageOptions: { globals: nodeGlobals },
  },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      nextPlugin.configs["core-web-vitals"],
    ],
    rules: {
      // 정의되지 않은 이름은 tsc가 검사한다.
      "no-undef": "off",
      "@typescript-eslint/no-explicit-any": "error",
      // hydration 뒤에 브라우저 값(테마, 화면 폭)을 읽는 코드까지 걸려서 경고로 둔다.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
);
