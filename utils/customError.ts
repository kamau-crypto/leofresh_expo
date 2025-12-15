//
//This React class was created to help handle error that might occur within the system. I.e server
//side errors. So if on mobile we want to throw an error, yes we throw an error, but to let
//the user know of the next step, we create a handler that is isolated for reporting the error.

import { showSnackBar } from "@/components/context/SnackBarContext";
import { SnackBarActionProps } from "@/constants";

//The other thing it does is helping the problem of dependecy injection.
//Without this, we would need to add pass the error reporting mechanism with each method as
//a parameter. such that each method has a parameter for error handling. This approach is tedious

export class LeofreshError extends Error {
	action?: SnackBarActionProps;

	constructor({
		message,
		action,
	}: {
		message: string;
		action?: SnackBarActionProps;
	}) {
		super(message);
		this.name = "LeofreshError";
		this.action = action;

		// Defer to avoid blocking error construction
		queueMicrotask(() => {
			try {
				showSnackBar({ message, action });
			} catch (err) {
				console.error("Snackbar display failed:", err);
			}
		});
	}

	/**
	 * Show error notification without throwing
	 * Use this when you want to display an error but continue execution
	 */
	static notify({
		message,
		action,
	}: {
		message: string;
		action?: SnackBarActionProps;
	}): void {
		queueMicrotask(() => {
			try {
				showSnackBar({ message, action });
			} catch (err) {
				console.error("Snackbar display failed:", err);
			}
		});
	}
}
