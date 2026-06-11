// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const tsPlugin = require("@typescript-eslint/eslint-plugin");
const tsParser = require("@typescript-eslint/parser");
const reactPlugin = require("eslint-plugin-react");

module.exports = defineConfig([
	...expoConfig,
	{
		ignores: ["dist/*", "node_modules/*", ".expo/*", "android/*", "ios/*"],
	},
	{
		files: ["**/*.{ts,tsx,js,jsx}"],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				ecmaVersion: "latest",
				sourceType: "module",
				ecmaFeatures: {
					jsx: true,
				},
			},
		},
		plugins: {
			"@typescript-eslint": tsPlugin,
			react: reactPlugin,
		},
		settings: {
			react: {
				version: "detect",
			},
		},
		rules: {
			// React Rules
			"react/jsx-uses-react": "off",
			"react/react-in-jsx-scope": "off",
			"react/prop-types": "off",
			"react/jsx-max-props-per-line": [
				"warn",
				{ maximum: 1, when: "multiline" },
			],
			"react/jsx-first-prop-new-line": ["warn", "multiline"],
			"react/jsx-closing-bracket-location": ["warn", "line-aligned"],
			"react/jsx-closing-tag-location": "warn",
			"react/jsx-curly-spacing": ["warn", { when: "never", children: true }],
			"react/jsx-equals-spacing": ["warn", "never"],
			"react/jsx-indent": ["warn", "tab"],
			"react/jsx-indent-props": ["warn", 4],
			"react/jsx-props-no-multi-spaces": "warn",
			"react/jsx-tag-spacing": [
				"warn",
				{
					closingSlash: "never",
					beforeSelfClosing: "always",
					afterOpening: "never",
					beforeClosing: "never",
				},
			],
			"react/self-closing-comp": [
				"warn",
				{
					component: true,
					html: true,
				},
			],

			// React Hooks Rules (expo includes this plugin, we just configure the rules)
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",

			// TypeScript Rules
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					argsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
				},
			],
			"@typescript-eslint/no-explicit-any": "warn",
			"@typescript-eslint/consistent-type-imports": [
				"warn",
				{
					prefer: "type-imports",
					disallowTypeAnnotations: false,
				},
			],

			// General Code Quality
			"no-console": ["warn", { allow: ["warn", "error"] }],
			"prefer-const": "warn",
			eqeqeq: ["error", "always"],
			curly: ["warn", "all"],
			"no-multi-spaces": "warn",
			"no-trailing-spaces": "warn",
			semi: ["warn", "always"],
			quotes: ["warn", "double", { avoidEscape: true }],
			"object-curly-spacing": ["warn", "always"],
			"array-bracket-spacing": ["warn", "never"],
			"arrow-spacing": "warn",
			"key-spacing": ["warn", { beforeColon: false, afterColon: true }],
			"keyword-spacing": "warn",
			"space-before-blocks": "warn",
			"space-infix-ops": "warn",
		},
	},
]);
