// @ts-check
const eslint = require("@eslint/js");
const { defineConfig } = require("eslint/config");
const tseslint = require("typescript-eslint");
const angular = require("angular-eslint");

module.exports = defineConfig([
  {
    // demo feature is dev-only and exempt from the hardcode/style rules
    ignores: ["src/app/feature/demo/**"],
  },
  {
    files: ["**/*.ts"],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "app",
          style: "camelCase",
        },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: "app",
          style: "kebab-case",
        },
      ],
      // CONTRIBUTING.md standards (the only TS rules the team mandates)
      "@typescript-eslint/no-explicit-any": "error",
      "@angular-eslint/prefer-on-push-component-change-detection": "error",
      // Off: opinionated rules from the recommended/stylistic presets that
      // CONTRIBUTING.md does NOT require (constructor injection is allowed §2;
      // type-vs-interface and noop CVA methods are fine).
      "@typescript-eslint/no-empty-function": "off",
      "@angular-eslint/prefer-inject": "off",
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/array-type": "off",
    },
  },
  {
    files: ["**/*.html"],
    extends: [
      angular.configs.templateRecommended,
      angular.configs.templateAccessibility,
    ],
    rules: {
      // a11y: keep visible but non-blocking (not mandated by CONTRIBUTING, but
      // ponytail keeps accessibility tracked rather than dropped).
      "@angular-eslint/template/label-has-associated-control": "warn",
      "@angular-eslint/template/click-events-have-key-events": "warn",
      "@angular-eslint/template/interactive-supports-focus": "warn",
    },
  }
]);
