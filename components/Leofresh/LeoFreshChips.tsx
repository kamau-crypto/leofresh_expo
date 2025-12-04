import { StyleSheet } from "react-native";
import { Chip } from "react-native-paper";
import { useLeoFreshTheme } from "../context";

export function LeoFreshPrimaryChip({ text }: { text: string }) {
	const { theme } = useLeoFreshTheme();
	const colors = {
		borderColor: theme.colors.primary,
		backgroundColor: theme.colors.onSecondary,
	};
	return <Chip style={{ ...styles.chipStyle, ...colors }}>{text}</Chip>;
}

const styles = StyleSheet.create({
	chipStyle: {
		borderWidth: 1,
		borderRadius: 30,
	},
});
