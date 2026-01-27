/* eslint quotes: "off" */
import path from "node:path";
import { fileURLToPath } from "node:url";

import { fixupPluginRules } from "@eslint/compat";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import { defineConfig, globalIgnores } from "eslint/config";
import i18next from "eslint-plugin-i18next";
import jsxA11Y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default defineConfig([
  globalIgnores([
    "public/scripts/**.js",
    "src/shared/locales",
    "eslint-local-rules/**",
    "**/*.spec.ts",
    "**/react-email-starter",
    "**/axios-base-query.ts",
    "eslint.config.*",
    ".eslintrc.*",
    ".eslintignore",
    ".prettierrc*",
    "prettier.config.*",
    ".prettierignore",
    "next.config.*",
    "postcss.config.*",
    "tailwind.config.*",
    "tsconfig.json",
    "tsconfig.*.json",
    "jest.config.*",
    "jest.setup.*",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    "*.config.js",
    "*.config.mjs",
    "*.config.ts",
    "*.config.cjs",
    "components.json",
    "steiger.config.*",
  ]),
  {
    extends: [
      ...compat.extends("plugin:react/recommended"),
      ...compat.extends("airbnb"),
      ...compat.extends(
        "@feature-sliced/eslint-config/rules/import-order/experimental",
      ),
      ...compat.extends("@feature-sliced/eslint-config/rules/public-api"),
      ...compat.extends("@feature-sliced/eslint-config/rules/layers-slices"),
      ...compat.extends("prettier"),
      ...compat.extends("plugin:prettier/recommended"),
    ],

    plugins: {
      react,
      "jsx-a11y": jsxA11Y,
      "react-hooks": fixupPluginRules(reactHooks),
      "unused-imports": unusedImports,
      i18next,
    },

    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },

      parser: tsParser,
      ecmaVersion: "latest",
      sourceType: "module",

      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      "import/resolver": {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },

    rules: {
      "prettier/prettier": "error",
      "import/extensions": "off",
      "react/react-in-jsx-scope": "off",
      "react/jsx-no-useless-fragment": "warn",
      "new-cap": "warn",
      "no-unused-expressions": "warn",
      "jsx-a11y/label-has-associated-control": "off",
      "import/no-named-default": "warn",
      "no-promise-executor-return": "warn",
      "import/order": "warn",
      "import/no-internal-modules": "off",
      "boundaries/element-types": "warn",

      "react/jsx-filename-extension": [
        2,
        {
          extensions: [".ts", ".js", ".jsx", ".tsx"],
        },
      ],

      "jsx-a11y/alt-text": [
        2,
        {
          elements: ["img", "object", "area", 'input[type="image"]'],
          img: ["Image"],
          object: ["Object"],
          area: ["Area"],
          'input[type="image"]': ["InputImage"],
        },
      ],

      camelcase: "off",
      "import/no-unresolved": "off",
      "import/prefer-default-export": "off",
      "no-unused-vars": "off",
      "react/require-default-props": "off",
      "consistent-return": "off",

      "comma-dangle": [
        "warn",
        {
          arrays: "never",
          objects: "never",
          imports: "always-multiline",
          exports: "always-multiline",
          functions: "never",
        },
      ],

      "react/jsx-props-no-spreading": "off",

      "react/function-component-definition": [
        2,
        {
          namedComponents: "arrow-function",
        },
      ],

      "no-shadow": "off",
      "import/no-extraneous-dependencies": "off",
      "no-underscore-dangle": "off",
      "jsx-a11y/click-events-have-key-events": "off",
      "jsx-a11y/no-static-element-interactions": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "no-param-reassign": "warn",
      "react/jsx-no-bind": "warn",
      "react/no-array-index-key": "warn",
      "arrow-body-style": "off",
      "no-undef": "error",
      "react/no-unstable-nested-components": "warn",
      "react/button-has-type": "off",
      "object-curly-newline": "off",

      "operator-linebreak": [
        "error",
        "none",
        {
          overrides: {
            "=": "after",
            "?": "before",
            ":": "before",
            "&&": "after",
            "||": "after",
          },
        },
      ],

      "no-control-regex": 0,

      "react/jsx-max-props-per-line": [
        "error",
        {
          maximum: 5,
        },
      ],

      "no-multiple-empty-lines": [
        2,
        {
          max: 1,
        },
      ],

      "arrow-parens": ["error", "as-needed"],
      "linebreak-style": "off",

      "react/jsx-wrap-multilines": [
        "error",
        {
          declaration: "parens",
          assignment: "parens",
          return: "parens",
          arrow: "parens",
          condition: "ignore",
          logical: "ignore",
          prop: "ignore",
        },
      ],

      "max-len": [
        "error",
        {
          ignoreComments: true,
          code: 120,
        },
      ],

      semi: ["error", "always"],
      quotes: ["error", "double"],

      indent: [
        "error",
        2,
        {
          ignoredNodes: ["TemplateLiteral"],
          SwitchCase: 1,
        },
      ],

      "react/jsx-boolean-value": ["error", "never"],

      "react/jsx-curly-brace-presence": [
        "error",
        {
          props: "never",
          children: "ignore",
        },
      ],

      "react/jsx-no-duplicate-props": "error",
    },
  },
]);
