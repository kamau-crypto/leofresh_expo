import { appColors } from "@/constants/theme";
import { StyleSheet } from "react-native";
import { Chip } from "react-native-paper";
import { useLeoFreshTheme } from "../context";

type ChipVariant =
	| "warning"
	| "error"
	| "info"
	| "success"
	| "default"
	| "primary";

export function LeoFreshChip({
	text,
	variant = "primary",
}: {
	text: string;
	variant?: ChipVariant;
}) {
	const { theme } = useLeoFreshTheme();
	const colors = appColors.colors;

	const getChipColors = () => {
		switch (variant) {
			case "warning":
				return {
					textColor: colors.chipWarning,
					backgroundColor: colors.chipWarningBackground,
				};
			case "error":
				return {
					textColor: colors.chipError,
					backgroundColor: colors.chipErrorBackground,
				};
			case "info":
				return {
					textColor: colors.chipInfo,
					backgroundColor: colors.chipInfoBackground,
				};
			case "success":
				return {
					textColor: colors.chipSuccess,
					backgroundColor: colors.chipSuccessBackground,
				};
			case "default":
				return {
					textColor: colors.chipDefault,
					backgroundColor: colors.chipDefaultBackground,
				};
			case "primary":
			default:
				return {
					textColor: theme.colors.primary,
					backgroundColor: theme.colors.onSecondary,
				};
		}
	};

	const chipColors = getChipColors();

	return (
		<Chip
			textStyle={{ color: chipColors.textColor, fontWeight: "bold" }}
			style={{
				...styles.chipStyle,
				backgroundColor: chipColors.backgroundColor,
			}}
		>
			{text}
		</Chip>
	);
}

// Legacy component - kept for backwards compatibility
export function LeoFreshPrimaryChip({ text }: { text: string }) {
	return <LeoFreshChip text={text} variant="primary" />;
}

const styles = StyleSheet.create({
	chipStyle: {
		borderWidth: 1,
		borderRadius: 30,
		borderColor: "transparent",
	},
});
