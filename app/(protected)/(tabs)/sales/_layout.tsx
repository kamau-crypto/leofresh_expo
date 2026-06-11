import { Stack } from "expo-router";
import React from "react";

export default function SalesInvoiceLayout() {
	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{ title: "Sales Invoice List", headerShown: false }}
			/>
			<Stack.Screen
				name="[id]"
				options={{
					title: "Sales Invoice Details",
					headerShown: false,
					presentation: "formSheet",
					gestureEnabled: false, // Prevent swipe-to-dismiss during signing
					animation: "slide_from_bottom",
					sheetGrabberVisible: true,
					sheetInitialDetentIndex: 0,
					sheetAllowedDetents: [0.5, 0.7], // More space for signature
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
