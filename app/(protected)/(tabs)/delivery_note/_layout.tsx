import { Stack } from "expo-router";

export default function DeliveryNoteLayout() {
	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{ title: "Delivery Note List", headerShown: false }}
			/>
			<Stack.Screen
				name="[id]"
				options={{
					title: "Delivery Note Details",
					headerShown: false,
					presentation: "pageSheet",
					gestureEnabled: false, // Prevent swipe-to-dismiss during signing
					animation: "slide_from_bottom",
					sheetGrabberVisible: true,
					sheetInitialDetentIndex: 0,
					sheetAllowedDetents: [0.85], // More space for signature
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
