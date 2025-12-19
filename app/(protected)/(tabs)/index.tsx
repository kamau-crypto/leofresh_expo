import { useProfileStore } from "@/store/profile";

import { ShopPage } from "@/screens/home/ShopPage";
import { useUserStore } from "@/store/user";
import { useFocusEffect, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function HomeScreen() {
	const { profile } = useProfileStore();
	const { user } = useUserStore();
	const [isHydrated, setIsHydrated] = useState(false);

	useEffect(() => {
		const checkHydration = () => {
			const userHydrated = useUserStore.persist.hasHydrated();
			const profileHydrated = useProfileStore.persist.hasHydrated();
			if (userHydrated && profileHydrated) {
				setIsHydrated(true);
			}
		};

		checkHydration();

		const unsubUser = useUserStore.persist.onFinishHydration(() =>
			checkHydration()
		);
		const unsubProfile = useProfileStore.persist.onFinishHydration(() =>
			checkHydration()
		);

		return () => {
			unsubUser();
			unsubProfile();
		};
	}, []);

	const router = useRouter();
	const hasNavigated = useRef(false);

	useFocusEffect(() => {
		if (!isHydrated) return;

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

	if (!isHydrated) {
		return (
			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	if (!user) {
		return router.replace("/login");
	}

	return <ShopPage />;
}
