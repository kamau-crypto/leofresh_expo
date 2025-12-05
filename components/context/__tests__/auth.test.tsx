import React from "react";
import { renderHook, act } from "@testing-library/react-native";
import {
	SessionProvider,
	useSession,
} from "../AuthenticationContext";
import { useUserStore } from "../../../store/user";
import { useStorageState } from "../../../hooks/secure_store";
import { loginUser } from "../../../hooks/login";

// Mock dependencies
jest.mock("../store/user");
jest.mock("../hooks/secure_store");
jest.mock("../hooks/login");
jest.mock("expo-router", () => ({
	useRouter: () => ({
		replace: jest.fn(),
	}),
}));

describe("AuthenticationContext", () => {
	beforeEach(() => {
		jest.clearAllMocks();
		(useUserStore as unknown as jest.Mock).mockReturnValue({
			updateUser: jest.fn(),
			user: null,
		});
		(useStorageState as unknown as jest.Mock).mockReturnValue({
			state: [false, null],
			setValue: jest.fn(),
		});
	});

	it("should sign in successfully", async () => {
		const mockLoginResponse = {
			message: "valid-token",
			user: {
				email: "test@example.com",
				full_name: "Test User",
				username: "testuser",
				type: "user",
				roles: [{ role: "admin" }],
			},
		};

		(loginUser as jest.Mock).mockResolvedValue(mockLoginResponse);
		const mockSetSession = jest.fn();
		const mockUpdateUser = jest.fn();

		(useStorageState as unknown as jest.Mock).mockReturnValue({
			state: [false, null],
			setValue: mockSetSession,
		});
		(useUserStore as unknown as jest.Mock).mockReturnValue({
			updateUser: mockUpdateUser,
			user: null,
		});

		const wrapper = ({ children }: { children: React.ReactNode }) => (
			<SessionProvider>{children}</SessionProvider>
		);

		const { result } = renderHook(() => useSession(), { wrapper });

		await act(async () => {
			await result.current.signIn({
				username: "testuser",
				password: "password",
			});
		});

		expect(loginUser).toHaveBeenCalledWith({
			username: "testuser",
			password: "password",
		});
		expect(mockSetSession).toHaveBeenCalledWith("valid-token");
		expect(mockUpdateUser).toHaveBeenCalledWith(
			expect.objectContaining({
				username: "testuser",
				email: "test@example.com",
			})
		);
	});
});
