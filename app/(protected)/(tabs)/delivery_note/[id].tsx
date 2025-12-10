import { appColors } from "@/constants";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export default function DeliveryNoteDetails() {
	const { id } = useLocalSearchParams();
	return (
		<View style={styles.container}>
			<View style={styles.grabberContainer}>
				<View style={styles.grabber}></View>
			</View>
			<ScrollView
				style={{
					marginTop: 20,
					paddingHorizontal: 10,
				}}
			>
				<Text>Delivery Note Details for Delivery Note {id}</Text>
			</ScrollView>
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
