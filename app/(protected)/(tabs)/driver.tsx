import { LeoFreshKeyBoardView } from "@/components";
import { appColors } from "@/constants";
import { DeliveryNote } from "@/screens/driver/list/DeliveryNote";
import React from "react";
import { StyleSheet } from "react-native";

export default function DriverScreen() {
	return (
		<LeoFreshKeyBoardView style={styles.container}>
			<DeliveryNote />
		</LeoFreshKeyBoardView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: appColors.colors.surface,
	},
});
