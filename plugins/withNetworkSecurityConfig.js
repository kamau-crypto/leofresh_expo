const fs = require("fs");
const path = require("path");
const {
	AndroidConfig,
	withAndroidManifest,
	withDangerousMod,
} = require("@expo/config-plugins");

const NETWORK_SECURITY_CONFIG_SOURCE = path.join(
	__dirname,
	"network_security_config.xml"
);

/**
 * Expo Config Plugin for Network Security Configuration
 *
 * @description
 * This plugin configures Android's Network Security Config for the app.
 * It replaces the deprecated `networkSecurityConfig` property in app.json (SDK 54+).
 *
 * @deprecated_mechanism (Pre-SDK 54)
 * Previously, network security config was set directly in app.json:
 * ```json
 * {
 *   "expo": {
 *     "android": {
 *       "networkSecurityConfig": "@xml/network_security_config"
 *     }
 *   }
 * }
 * ```
 *
 * @new_mechanism (SDK 54+)
 * Now uses Expo Config Plugin approach:
 * 1. Create this plugin file in `plugins/` directory
 * 2. Reference it in app.json plugins array:
 * ```json
 * {
 *   "expo": {
 *     "plugins": [
 *       "./plugins/withNetworkSecurityConfig"
 *     ]
 *   }
 * }
 * ```
 * 3. Plugin runs during `expo prebuild` and modifies AndroidManifest.xml
 *
 * @how_it_works
 * 1. During prebuild, this plugin is executed
 * 2. It modifies the Android manifest to add the networkSecurityConfig attribute
 * 3. The attribute points to the XML file at: android/app/src/main/res/xml/network_security_config.xml
 * 4. That XML file contains your domain configurations, SSL settings, etc.
 *
 * @benefits
 * - Works with Expo SDK 54+
 * - Integrates with Expo's prebuild system
 * - Maintainable and version-controlled
 * - No manual AndroidManifest.xml editing required
 *
 * @usage
 * Add to app.json:
 * ```json
 * {
 *   "plugins": ["./plugins/withNetworkSecurityConfig"]
 * }
 * ```
 *
 * Then run:
 * ```bash
 * npx expo prebuild --clean
 * ```
 *
 * @see https://docs.expo.dev/config-plugins/introduction/
 * @see https://developer.android.com/training/articles/security-config
 */
const withNetworkSecurityConfig = (config) => {
	config = withAndroidManifest(config, async (config) => {
		const androidManifest = config.modResults;
		const mainApplication =
			AndroidConfig.Manifest.getMainApplicationOrThrow(androidManifest);

		if (!mainApplication.$) {
			mainApplication.$ = {};
		}

		// Add network security config attribute to application tag
		// This tells Android to use our custom network security configuration
		mainApplication.$["android:networkSecurityConfig"] =
			"@xml/network_security_config";

		return config;
	});

	return withDangerousMod(config, [
		"android",
		async (config) => {
			const resXmlDir = path.join(
				config.modRequest.platformProjectRoot,
				"app",
				"src",
				"main",
				"res",
				"xml"
			);
			await fs.promises.mkdir(resXmlDir, { recursive: true });
			await fs.promises.copyFile(
				NETWORK_SECURITY_CONFIG_SOURCE,
				path.join(resXmlDir, "network_security_config.xml")
			);
			return config;
		},
	]);
};

module.exports = withNetworkSecurityConfig;
