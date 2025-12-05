/**
 * Special error class for authentication failures
 * This error should NOT trigger snackbar notifications
 * but should trigger redirect to login
 */
export class AuthenticationError extends Error {
	constructor(message: string = "Authentication required") {
		super(message);
		this.name = "AuthenticationError";
	}

	/**
	 * Helper to check if error is authentication-related
	 */
	static isAuthError(error: any): boolean {
		return (
			error instanceof AuthenticationError ||
			error?.name === "AuthenticationError" ||
			error?.response?.status === 401 ||
			error?.response?.status === 403
		);
	}
}
