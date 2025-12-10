import { Stack } from "expo-router";

export default function DeliveryNoteLayout() {
	return (
		<Stack>
			<Stack.Screen name="index" options={{ title: "Delivery Note List" }} />
			<Stack.Screen
				name="[id]"
				options={{
					title: "Delivery Note Details",
					presentation: "formSheet",
					gestureDirection: "vertical",
					animation: "slide_from_bottom",
					sheetGrabberVisible: true, // Using custom grabber
					sheetInitialDetentIndex: 0,
					sheetAllowedDetents: [0.85],
					sheetCornerRadius: 24,
					sheetExpandsWhenScrolledToEdge: true,
					sheetElevation: 24,
					sheetLargestUndimmedDetentIndex: 0,
					contentStyle: {
						backgroundColor: "transparent",
						padding: 0,
					},
				}}
			/>
		</Stack>
	);
}
