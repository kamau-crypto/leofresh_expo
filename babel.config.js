module.exports = function (api) {
	api.cache(true);

	return {
		presets: [
			["babel-preset-expo",
			{
				unstable_transformImportMeta: true,
				jsxRuntime: "automatic",
			},]
		],
		plugins: [
			// Only keep essential plugins
			"react-native-paper/babel",
			// Uncomment only if using reanimated
			// "react-native-reanimated/plugin",
		],
		env: {
			production: {
				plugins: ["react-native-paper/babel"],
			},
		},
	};
};
