import "react-native-gesture-handler/jestSetup";

// Mock Reanimated
jest.mock("react-native-reanimated", () => {
	const Reanimated = require("react-native-reanimated/mock");
	// The mock for `call` immediately calls the callback which is incorrect
	// So we override it with a no-op
	Reanimated.default.call = () => {};
	return Reanimated;
});

// Mock Expo Router
jest.mock("expo-router", () => ({
	useRouter: () => ({
		push: jest.fn(),
		replace: jest.fn(),
		back: jest.fn(),
	}),
	useSegments: () => [],
	Stack: {
		Screen: () => null,
	},
}));

// Mock SecureStore
jest.mock("expo-secure-store", () => ({
	getItemAsync: jest.fn(),
	setItemAsync: jest.fn(),
	deleteItemAsync: jest.fn(),
}));

// Mock AsyncStorage
jest.mock("@react-native-async-storage/async-storage", () => ({
	default: {
		getItem: jest.fn(),
		setItem: jest.fn(),
		removeItem: jest.fn(),
		clear: jest.fn(),
		getAllKeys: jest.fn(),
		multiGet: jest.fn(),
		multiSet: jest.fn(),
		multiRemove: jest.fn(),
	},
}));

// Mock React Native Paper
jest.mock("react-native-paper", () => {
	const RealModule = jest.requireActual("react-native-paper");
	const MockedModule = {
		...RealModule,
		Provider: ({ children }) => children,
		// Add other mocks if needed
	};
	return MockedModule;
});
