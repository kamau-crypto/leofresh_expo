import { appColors } from "@/constants";
import { useProfileStore } from "@/store/profile";
import { useUserStore } from "@/store/user";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export function ShopDetails() {
	const { profile } = useProfileStore();
	const { user } = useUserStore();

	return (
		<View style={styles.container}>
			<Text variant="titleMedium" style={{ padding: 4, textAlign: "center" }}>
				Welcome, {user?.username} to
			</Text>
			<Text variant="headlineMedium" style={styles.title}>
				{profile ? profile.customer : " Unknown"}
			</Text>
		</View>
	);
}
const styles = StyleSheet.create({
	container: {
		backgroundColor: appColors.colors.surfaceVariant,
		paddingTop: 10,
		paddingHorizontal: "20%",
		borderRadius: 10,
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
	},
});
