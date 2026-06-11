import { LeoFreshKeyBoardView } from "@/components";
import { PaymentEntry } from "@/screens/bank/PaymentEntry";
import { StyleSheet } from "react-native";

export default function Bank() {
	return (
		<LeoFreshKeyBoardView style={styles.container}>
			<PaymentEntry />
		</LeoFreshKeyBoardView>
	);
}

const styles = StyleSheet.create({
	container: {
		padding: 4,
		flex: 1,
		height: "100%",
		flexDirection: "column",
		rowGap: 10,
	},
});
