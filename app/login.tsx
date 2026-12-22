import { useLeoFreshTheme } from "@/components";
import { LoginPage } from "@/screens/LoginPage";
import React from "react";
import {
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function login() {
	const insets = useSafeAreaInsets();
	const { theme } = useLeoFreshTheme();

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === "ios" ? "padding" : "height"}
			style={[
				styles.root,
				{
					backgroundColor: theme.colors.background,
					paddingTop: insets.top,
				},
			]}
		>
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={[
					styles.container,
					{ paddingBottom: insets.bottom + 24 },
				]}
				keyboardShouldPersistTaps="handled"
				showsVerticalScrollIndicator={false}
			>
				<LoginPage />
			</ScrollView>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	root: {
		flex: 1,
	},
	scroll: {
		flex: 1,
	},
	container: {
		flexGrow: 1,
		justifyContent: "center",
		paddingHorizontal: 24,
		paddingTop: 16,
	},
});
