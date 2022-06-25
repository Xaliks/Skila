module.exports = {
	plugins: ["prettier"],
	extends: ["@casper124578/eslint-config"],
	env: {
		node: true,
		es6: true,
	},
	parserOptions: {
		ecmaVersion: "latest",
		sourceType: "module",
	},
	globals: {
		bot: "writable",
		Logger: "writable",
	},
	rules: {
		"prettier/prettier": "error",

		"promise/catch-or-return": "off",
		"promise/no-nesting": "off",
		"no-eval": "off",
		"no-restricted-globals": "off",
	},
};
