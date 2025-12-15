import { LeoFreshKeyBoardView, useLeoFreshTheme } from "@/components";
import { LoginPage } from "@/screens/LoginPage";
import React from "react";
import {
	Animated,
	ScrollView,
	StyleSheet,
	View,
	useWindowDimensions,
} from "react-native";
import { Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function login() {
	const { top } = useSafeAreaInsets();
	const { theme } = useLeoFreshTheme();
	const { height, width } = useWindowDimensions();
	// Add a safe area view for the app to tackle edge to edge display problems.
	return (
		<LeoFreshKeyBoardView
			style={{
				width: width,
				height: height,
				backgroundColor: theme.colors.background,
				paddingTop: top,
			}}
		>
			<View
				style={{
					...styles.header,
					backgroundColor: theme.colors.inversePrimary,
				}}
			>
				<Text variant="titleLarge" style={styles.heading}>
					Login to Leofresh
				</Text>
			</View>
			<Animated.View style={{ flex: 1, width: "100%", paddingBottom: 20 }}>
				<ScrollView
					contentContainerStyle={{
						...styles.container,
						height: height - styles.header.height,
						backgroundColor: theme.colors.background,
						paddingBottom: styles.header.height,
					}}
				>
					<LoginPage />
				</ScrollView>
			</Animated.View>
		</LeoFreshKeyBoardView>
	);
}

const styles = StyleSheet.create({
	container: {
		display: "flex",
		flexDirection: "column",
		width: "100%",
		justifyContent: "center",
	},
	header: {
		height: 60,
		display: "flex",
		width: "100%",
		padding: 2,
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
	},
	heading: {
		fontWeight: "bold",
		fontSize: 20,
	},
});
