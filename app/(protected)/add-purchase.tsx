import { CreatePurchaseOrder } from "@/screens/purchaseOrder/form/CreatePurchaseOrder";
import { useHeaderHeight } from "expo-router/react-navigation";
import React from "react";
import { KeyboardAvoidingView } from "react-native";

export default function AddPurchase() {
	const top = useHeaderHeight();
	return (
		<KeyboardAvoidingView style={{ flex: 1 }}>
			<CreatePurchaseOrder />
		</KeyboardAvoidingView>
	);
}
