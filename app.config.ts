import { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
	name: "Leofresh",
	description: "LeoFresh Limited Mobile app",
	slug: "leofresh",
	version: "0.0.2",
	orientation: "portrait",
	icon: "./assets/images/icon.png",
	jsEngine: "hermes",
	scheme: "myapp",
	userInterfaceStyle: "automatic",
	newArchEnabled: true,
	androidStatusBar: {
		barStyle: "dark-content",
	},
	splash: {
		image: "./assets/images/adaptive-icon.png",
		resizeMode: "contain",
		backgroundColor: "#ffffff",
	},
	ios: {
		supportsTablet: true,
		infoPlist: {
			NSFaceIDUsageDescription:
				"This app uses Face ID for secure authentication and biometric login.",
			NSBiometricUsageDescription:
				"This app uses biometric authentication (Touch ID/Face ID) for secure login.",
		},
	},
	android: {
		edgeToEdgeEnabled: true,
		permissions: [
			"INTERNET",
			"ACCESS_NETWORK_STATE",
			"ACCESS_WIFI_STATE",
			"CHANGE_NETWORK_STATE",
			"CHANGE_WIFI_STATE",
			"FOREGROUND_SERVICE",
			"USE_FINGERPRINT",
			"USE_BIOMETRIC",
		],
		adaptiveIcon: {
			foregroundImage: "./assets/images/adaptive-icon.png",
			backgroundColor: "#ffffff",
		},
		package: "com.leofresh.leofresh",
	},
	web: {
		bundler: "metro",
		output: "static",
		favicon: "./assets/images/favicon.png",
	},
	plugins: [
		"expo-router",
		"./plugins/withNetworkSecurityConfig",
		[
			"expo-asset",
			{
				assets: ["./assets/leofresh/logo.png"],
			},
		],
		[
			"expo-secure-store",
			{
				configureAndroidBackup: true,
				faceIDPermission:
					"Allow $(PRODUCT_NAME) to access your Face ID biometric data.",
			},
		],
		[
			"expo-build-properties",
			{
				android: {
					buildFromSource: true,
					enableBundleCompression: true,
					enableProguardInReleaseBuilds: true,
					enableShrinkResourcesInReleaseBuilds: true,
				},
			},
		],
		[
			"expo-font",
			{
				fonts: ["./assets/fonts/Quicksand.ttf"],
				android: {
					fonts: [
						{
							fontFamily: "Quicksand",
							fontDefinitions: [
								{
									path: "./assets/fonts/Quicksand.ttf",
									weight: 400,
								},
							],
						},
					],
				},
			},
		],
		"expo-web-browser",
		[
			"@sentry/react-native/expo",
			{
				organization: "kitan",
				project: "leofresh-expo",
				url: "https://sentry.io/",
			},
		],
	],
	experiments: {
		typedRoutes: true,
	},
	extra: {
		EXPO_ROUTER_APP_ROOT: "./app",
		router: {
			origin: false,
		},
		eas: {
			projectId: "5ad3bdb2-4588-47b2-bac5-4b762a79888b",
		},
	},
	owner: "kamaupeter343",
	runtimeVersion: {
		policy: "appVersion",
	}
});
