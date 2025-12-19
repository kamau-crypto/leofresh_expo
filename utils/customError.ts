//
//This React class was created to help handle error that might occur within the system. I.e server
//side errors. So if on mobile we want to throw an error, yes we throw an error, but to let
//the user know of the next step, we create a handler that is isolated for reporting the error.

import { showSnackBar } from "@/components/context/SnackBarContext";
import { SnackBarActionProps } from "@/constants";
import * as Sentry from "@sentry/react-native";
import { isDevelopment } from "./env";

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
				// Only log snackbar display failures in development
				if (isDevelopment()) {
					console.error("Snackbar display failed:", err);
				}
			}
		});
	}

	/**
	 * Show error notification and capture to Sentry
	 * Use this when you want to display an error but continue execution
	 * Errors are automatically sent to Sentry in production
	 */
	static notify({
		message,
		action,
		error,
		captureInSentry = true,
		sentryContext,
	}: {
		message: string;
		action?: SnackBarActionProps;
		error?: Error | unknown;
		captureInSentry?: boolean;
		sentryContext?: {
			level?: Sentry.SeverityLevel;
			tags?: Record<string, string>;
			extra?: Record<string, any>;
		};
	}): void {
		queueMicrotask(() => {
			try {
				showSnackBar({ message, action });
				captureMessage(message, "error", {
					...sentryContext?.extra,
				});
			} catch (err) {
				if (isDevelopment()) {
					// console.error("Snackbar notification failed:", err);
					captureMessage(message, "error", {
						...sentryContext?.extra,
					});
				}
			}

			// Capture to Sentry if enabled
			if (captureInSentry) {
				const errorToCapture = error || new Error(message);
				if (errorToCapture instanceof Error) {
					// If an error object is provided, capture as exception
					captureException(errorToCapture, {
						level: sentryContext?.level || "error",
						tags: sentryContext?.tags,
						extra: {
							...sentryContext?.extra,
							userMessage: message,
						},
					});
				} else {
					// If no error object, capture as message
					captureMessage(message, sentryContext?.level || "warning", {
						tags: sentryContext?.tags,
						extra: sentryContext?.extra,
					});
				}
			}
		});
	}
}

/**
 * Internal helper to capture exception to Sentry
 * Only sends to Sentry in production, logs in development
 */
export function captureException(
	error: Error | unknown,
	context?: {
		level?: Sentry.SeverityLevel;
		tags?: Record<string, string>;
		extra?: Record<string, any>;
	}
): void {
	if (isDevelopment()) {
		console.error("Error captured:", error, context);
	} else {
		Sentry.captureException(error, {
			level: context?.level || "error",
			tags: context?.tags,
			extra: context?.extra,
		});
	}
}

/**
 * Internal helper to capture message to Sentry
 * Only sends to Sentry in production, logs in development
 */
function captureMessage(
	message: string,
	level: Sentry.SeverityLevel = "info",
	context?: {
		tags?: Record<string, string>;
		extra?: Record<string, any>;
	}
): void {
	if (isDevelopment()) {
		console.log(`[${level.toUpperCase()}] ${message}`);
	} else {
		Sentry.captureMessage(message, {
			level,
			tags: context?.tags,
			extra: context?.extra,
		});
	}
}
