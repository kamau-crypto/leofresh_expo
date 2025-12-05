import type { Config } from "jest";

const config: Config = {
	preset: "jest-expo",
	setupFilesAfterEnv: ["./jest.setup.js"],
	transformIgnorePatterns: [],
	testEnvironment: "node",
	moduleFileExtensions: ["ts", "tsx", "js", "jsx"],
	testMatch: ["**/__tests__/**/*.[jt]s?(x)", "**/?(*.)+(spec|test).[jt]s?(x)"],
};

export default config;
