import { appColors } from "@/constants";
import { PurchaseOrderDetails } from "@/screens/purchaseOrder/list/PurchaseOrderDetails";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function PurchaseOrderDetail() {
	const { id } = useLocalSearchParams<{ id: string }>();
	return (
		<View style={styles.container}>
			<View style={styles.grabberContainer}>
				<View style={styles.grabber}></View>
			</View>
			<PurchaseOrderDetails po_order={id} />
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
