import { Stack } from "expo-router";
import React from "react";

export default function PurchasesLayout() {
	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{ title: "Orders List", headerShown: false }}
			/>
			<Stack.Screen
				name="[id]"
				options={{
					title: "Order Details",
					headerShown: false,
					presentation: "formSheet",
					gestureEnabled: false, // Prevent swipe-to-dismiss during signing
					animation: "slide_from_bottom",
					sheetGrabberVisible: true,
					sheetInitialDetentIndex: 0,
					sheetAllowedDetents: [0.5, 0.8], // More space for signature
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
