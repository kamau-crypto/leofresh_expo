import { appColors } from "@/constants";
import { DeliveryNoteDetailsSheet } from "@/screens/delivery_note";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function DeliveryNoteDetails() {
	const { id } = useLocalSearchParams();
	return (
		<View style={styles.container}>
			<View style={styles.grabberContainer}>
				<View style={styles.grabber}></View>
			</View>
			<DeliveryNoteDetailsSheet name={id as string} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: appColors.colors.background,
		borderTopLeftRadius: 24,
		borderTopRightRadius: 24,
		overflow: "hidden",
	},
	grabberContainer: {
		paddingTop: 12,
		paddingBottom: 8,
		alignItems: "center",
	},
	grabber: {
		width: 40,
		height: 4,
		borderRadius: 2,
		backgroundColor: appColors.colors.tertiary,
		opacity: 0.8,
	},
});
