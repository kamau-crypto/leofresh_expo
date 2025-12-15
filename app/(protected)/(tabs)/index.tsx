import { ScrollView, StyleSheet } from "react-native";

import { appColors } from "@/constants";
import { Tanks } from "@/screens/home";
import { useProfileStore } from "@/store/profile";

import { ShopDetails } from "@/screens/home/Shop";
import { StockLevels } from "@/screens/home/StockLevels";
import { useUserStore } from "@/store/user";
import { useHeaderHeight } from "@react-navigation/elements";
import { useFocusEffect, useRouter } from "expo-router";
import { useRef } from "react";

export default function HomeScreen() {
	const top = useHeaderHeight();
	const { profile } = useProfileStore();
	const { user } = useUserStore();

	const router = useRouter();
	const hasNavigated = useRef(false);

	useFocusEffect(() => {
		// Prevent multiple redirects
		if (hasNavigated.current) {
			return;
		}

		if (user && profile) {
			hasNavigated.current = true;
		}

		// 1. If no user or no profile, redirect to settings
		if (!user || !profile) {
			hasNavigated.current = true;
			return router.push("/(protected)/settings");
		}

		// 2. Check user roles
		const isDriver = user.roles?.some((role) => role.role === "Delivery User");
		const isFleetManager = user.roles?.some(
			(role) => role.role === "Fleet Manager"
		);

		// 3. If user is a driver, redirect to driver route
		if (isDriver) {
			hasNavigated.current = true;
			return router.replace("/(protected)/(tabs)/delivery_note");
		}

		// 4. If user is a fleet manager, stay on this page (no redirect)
		if (isFleetManager) {
			return;
		}

		// 5. For all other users with a profile, stay on this page
		// (Users without profile are already redirected in step 1)
	});

	return (
		<ScrollView
			contentContainerStyle={{
				paddingTop: top,
				...styles.container,
				paddingBottom: 10,
			}}
		>
			<ShopDetails />
			<Tanks />
			<StockLevels />
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		width: "100%",
		alignItems: "center",
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		rowGap: 20,
	},
	title: {
		fontSize: 20,
		fontWeight: "bold",
		padding: 10,
		textAlign: "center",
	},
	card: {
		width: "80%",
		borderRadius: 10,
		padding: 4,
		alignContent: "center",
		backgroundColor: appColors.colors.surfaceVariant,
	},
});
