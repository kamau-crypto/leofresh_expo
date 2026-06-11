import { LeoFreshHeader } from "@/components";
import { useUserStore } from "@/store/user";
import { Redirect, Stack } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProtectedLayout() {
	const { user } = useUserStore();
	const { top } = useSafeAreaInsets();
	const store_key = SecureStore.getItem("auth_token");

	if (!user || !store_key) {
		return <Redirect href={"/login"} />;
	}
	return (
		<Stack
			screenOptions={{
				headerShown: false,
				headerTransparent: false,
				statusBarHidden: false,
				header: () => (
					<View style={{ paddingTop: top }}>
						<LeoFreshHeader />
					</View>
				),
			}}
		>
			<Stack.Screen
				name="(tabs)"
				options={{
					headerShown: true,
					fullScreenGestureShadowEnabled: true,
					statusBarStyle: "auto",
					statusBarAnimation: "fade",
				}}
			/>
			<Stack.Screen
				name="add-expense"
				options={{ headerShown: true, fullScreenGestureShadowEnabled: true }}
			/>
			<Stack.Screen
				name="add-purchase"
				options={{ headerShown: true, fullScreenGestureShadowEnabled: true }}
			/>
			<Stack.Screen
				name="add-request"
				options={{ headerShown: true, fullScreenGestureShadowEnabled: true }}
			/>
			<Stack.Screen
				name="add-sales"
				options={{ headerShown: true, fullScreenGestureShadowEnabled: true }}
			/>
			<Stack.Screen
				name="settings"
				options={{
					headerShown: false,
					fullScreenGestureShadowEnabled: true,
					presentation: "fullScreenModal",
				}}
			/>
			<Stack.Screen
				name="material_requests/[id]"
				options={{
					title: "Material Request Details",
					headerShown: false,
					presentation: "formSheet",
					gestureEnabled: false, // Prevent swipe-to-dismiss during signing
					animation: "slide_from_bottom",
					sheetGrabberVisible: true,
					sheetInitialDetentIndex: 0,
					sheetAllowedDetents: [0.4, 0.7], // More space for signature
					sheetCornerRadius: 24,
					sheetExpandsWhenScrolledToEdge: false, // CRITICAL: Prevents gesture conflicts
					sheetElevation: 24,
					sheetLargestUndimmedDetentIndex: -1,
					contentStyle: {
						backgroundColor: "transparent",
						padding: 0,
					},
				}}
			/>
		</Stack>
	);
}
