import { appColors } from "@/constants/theme";

type ChipVariant =
	| "warning"
	| "error"
	| "info"
	| "success"
	| "default"
	| "primary";

type ChipColors = {
	textStyle: { color: string; fontWeight: "bold" };
	backgroundColor: string;
};

/**
 * Get chip colors for a specific variant using the app theme
 */
function getChipColors(variant: ChipVariant): ChipColors {
	const colors = appColors.colors;

	switch (variant) {
		case "warning":
			return {
				textStyle: { color: colors.chipWarning, fontWeight: "bold" },
				backgroundColor: colors.chipWarningBackground,
			};
		case "error":
			return {
				textStyle: { color: colors.chipError, fontWeight: "bold" },
				backgroundColor: colors.chipErrorBackground,
			};
		case "info":
			return {
				textStyle: { color: colors.chipInfo, fontWeight: "bold" },
				backgroundColor: colors.chipInfoBackground,
			};
		case "success":
			return {
				textStyle: { color: colors.chipSuccess, fontWeight: "bold" },
				backgroundColor: colors.chipSuccessBackground,
			};
		case "primary":
			return {
				textStyle: { color: colors.primary, fontWeight: "bold" },
				backgroundColor: colors.primaryContainer,
			};
		case "default":
		default:
			return {
				textStyle: { color: colors.chipDefault, fontWeight: "bold" },
				backgroundColor: colors.chipDefaultBackground,
			};
	}
}

export function useCompileChipStyle({
	status,
}: {
	status: string;
}): ChipColors {
	// Map status strings to chip variants
	const statusVariantMap: Record<string, ChipVariant> = {
		// Draft state
		Draft: "warning",

		// Submitted/Active states
		"To Bill": "warning",
		Completed: "success",
		Delivered: "success",

		// Return states
		Return: "warning",
		"Return Issued": "info",

		// Closed/Cancelled states
		Closed: "default",
		Cancelled: "error",

		// Additional workflow states
		"Not Billed": "warning",
		"Partly Billed": "info",
		"Fully Billed": "success",
	};

	// Check if status string has a mapped variant
	return getChipColors(statusVariantMap[status]);
}
