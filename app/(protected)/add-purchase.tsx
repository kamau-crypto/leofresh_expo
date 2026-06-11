import { CreatePurchaseOrder } from "@/screens/purchaseOrder/form/CreatePurchaseOrder";
import { useHeaderHeight } from "@react-navigation/elements";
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
