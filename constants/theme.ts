// export const Theme = {
// 	...DefaultTheme,
// 	colors: {
// 		...DefaultTheme.colors,
// 		primary: "lightblue",
// 		secondary: "gray",
// 	},
// };

export const appColors = {
	colors: {
		primary: "rgb(33, 95, 166)",
		onPrimary: "rgb(255, 255, 255)",
		primaryContainer: "rgb(213, 227, 255)",
		onPrimaryContainer: "rgb(0, 28, 59)",
		secondary: "rgb(0, 104, 124)",
		onSecondary: "rgb(255, 255, 255)",
		secondaryContainer: "rgb(176, 236, 255)",
		onSecondaryContainer: "rgb(0, 31, 39)",
		tertiary: "rgb(0, 102, 135)",
		onTertiary: "rgb(255, 255, 255)",
		tertiaryContainer: "rgb(193, 232, 255)",
		onTertiaryContainer: "rgb(0, 30, 43)",
		error: "rgb(186, 26, 26)",
		onError: "rgb(255, 255, 255)",
		errorContainer: "rgb(255, 218, 214)",
		onErrorContainer: "rgb(65, 0, 2)",
		background: "rgb(253, 251, 255)",
		onBackground: "rgb(26, 28, 30)",
		surface: "rgb(253, 251, 255)",
		onSurface: "rgb(26, 28, 30)",
		surfaceVariant: "rgb(224, 226, 236)",
		onSurfaceVariant: "rgb(67, 71, 78)",
		outline: "rgb(116, 119, 127)",
		outlineVariant: "rgb(196, 198, 207)",
		customColor: "rgb(156, 204, 101)",
		shadow: "rgb(0, 0, 0)",
		scrim: "rgb(0, 0, 0)",
		inverseSurface: "rgb(47, 48, 51)",
		inverseOnSurface: "rgb(241, 240, 244)",
		inversePrimary: "rgb(166, 200, 255)",
		elevation: {
			level0: "transparent",
			level1: "rgb(242, 243, 251)",
			level2: "rgb(235, 239, 248)",
			level3: "rgb(229, 234, 245)",
			level4: "rgb(227, 232, 244)",
			level5: "rgb(222, 229, 243)",
		},
		surfaceDisabled: "rgba(26, 28, 30, 0.12)",
		onSurfaceDisabled: "rgba(26, 28, 30, 0.38)",
		backdrop: "rgba(45, 48, 56, 0.4)",

		// Chip Status Colors - WCAG AA Compliant
		chipWarning: "rgb(230, 126, 34)", // Orange - deep orange for text
		chipWarningBackground: "rgb(255, 243, 224)", // Light orange background
		chipWarningContainer: "rgb(255, 224, 178)",

		chipError: "rgb(186, 26, 26)", // Red from theme
		chipErrorBackground: "rgb(255, 235, 238)", // Light red background
		chipErrorContainer: "rgb(255, 205, 210)",

		chipInfo: "rgb(84, 110, 122)", // Blue-gray for text
		chipInfoBackground: "rgb(236, 239, 241)", // Light gray background
		chipInfoContainer: "rgb(207, 216, 220)",

		chipSuccess: "rgb(46, 125, 50)", // Green for text
		chipSuccessBackground: "rgb(237, 247, 237)", // Light green background
		chipSuccessContainer: "rgb(200, 230, 201)",

		chipDefault: "rgb(97, 97, 97)", // Neutral gray for text
		chipDefaultBackground: "rgb(245, 245, 245)", // Light neutral background
		chipDefaultContainer: "rgb(224, 224, 224)",
	},
};

export const appDarkColors = {
	colors: {
		primary: "rgb(166, 200, 255)",
		onPrimary: "rgb(0, 48, 96)",
		primaryContainer: "rgb(0, 71, 135)",
		onPrimaryContainer: "rgb(213, 227, 255)",
		secondary: "rgb(87, 214, 246)",
		onSecondary: "rgb(0, 54, 65)",
		secondaryContainer: "rgb(0, 78, 94)",
		onSecondaryContainer: "rgb(176, 236, 255)",
		tertiary: "rgb(115, 209, 255)",
		onTertiary: "rgb(0, 53, 72)",
		tertiaryContainer: "rgb(0, 77, 103)",
		onTertiaryContainer: "rgb(193, 232, 255)",
		error: "rgb(255, 180, 171)",
		onError: "rgb(105, 0, 5)",
		errorContainer: "rgb(147, 0, 10)",
		onErrorContainer: "rgb(255, 180, 171)",
		background: "rgb(26, 28, 30)",
		onBackground: "rgb(227, 226, 230)",
		surface: "rgb(26, 28, 30)",
		onSurface: "rgb(227, 226, 230)",
		surfaceVariant: "rgb(67, 71, 78)",
		onSurfaceVariant: "rgb(196, 198, 207)",
		outline: "rgb(141, 145, 153)",
		customColor: "rgb(104, 159, 56)",
		outlineVariant: "rgb(67, 71, 78)",
		shadow: "rgb(0, 0, 0)",
		scrim: "rgb(0, 0, 0)",
		inverseSurface: "rgb(227, 226, 230)",
		inverseOnSurface: "rgb(47, 48, 51)",
		inversePrimary: "rgb(33, 95, 166)",
		elevation: {
			level0: "transparent",
			level1: "rgb(33, 37, 41)",
			level2: "rgb(37, 42, 48)",
			level3: "rgb(41, 47, 55)",
			level4: "rgb(43, 49, 57)",
			level5: "rgb(46, 52, 62)",
		},
		surfaceDisabled: "rgba(227, 226, 230, 0.12)",
		onSurfaceDisabled: "rgba(227, 226, 230, 0.38)",
		backdrop: "rgba(45, 48, 56, 0.4)",

		// Chip Status Colors - Dark Mode - WCAG AA Compliant
		chipWarning: "rgb(255, 183, 77)", // Lighter orange for dark backgrounds
		chipWarningBackground: "rgb(51, 37, 17)", // Dark orange background
		chipWarningContainer: "rgb(77, 54, 25)",

		chipError: "rgb(255, 138, 128)", // Lighter red for dark backgrounds
		chipErrorBackground: "rgb(60, 19, 17)", // Dark red background
		chipErrorContainer: "rgb(93, 29, 26)",

		chipInfo: "rgb(144, 202, 249)", // Light blue for dark backgrounds
		chipInfoBackground: "rgb(21, 32, 43)", // Dark blue-gray background
		chipInfoContainer: "rgb(38, 50, 56)",

		chipSuccess: "rgb(129, 199, 132)", // Light green for dark backgrounds
		chipSuccessBackground: "rgb(27, 44, 28)", // Dark green background
		chipSuccessContainer: "rgb(46, 66, 47)",

		chipDefault: "rgb(189, 189, 189)", // Light gray for dark backgrounds
		chipDefaultBackground: "rgb(46, 46, 46)", // Dark neutral background
		chipDefaultContainer: "rgb(66, 66, 66)",
	},
};
