import { LeoFreshChip } from "@/components";
import { useGetPurchaaseOrderDetails } from "@/hooks/order";
import { format } from "date-fns";
import { useMemo } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { Icon, Text } from "react-native-paper";
import { OrderItem } from "./OrderItem";

export function PurchaseOrderDetails({ po_order }: { po_order: string }) {
	// const [purOrder, setPurOrder] = useState<GetPurchaseOrder | undefined>(
	// 	undefined
	// );

	// const purchaseOrder = new PurchaseOrder({ docType: "Purchase Order" });

	// useEffect(() => {
	// 	if (po_order.length > 1) {
	// 		const retrieveInvDetails = async () => {
	// 			const res = await purchaseOrder.retrievePurchaseOrder({
	// 				name: po_order,
	// 			});
	// 			if (res) {
	// 				setPurOrder(res);
	// 			}
	// 		};

	// 		retrieveInvDetails();
	// 	}
	// }, [po_order]);

	const { data, isLoading } = useGetPurchaaseOrderDetails({ name: po_order });

	const purOrder = useMemo(() => {
		if (!data) return undefined;
		return data;
	}, [data]);

	if (isLoading) {
		return <ActivityIndicator size={"small"} />;
	}

	if (!purOrder) {
		return (
			<View style={styles.no_item}>
				<Icon source="close-circle" size={50} color="gray" />
				<Text>No Purchase Order Items found.</Text>
			</View>
		);
	}
	return (
		<ScrollView contentContainerStyle={{ flex: 1, width: "100%" }}>
			<Text style={{ textAlign: "center" }} variant="titleMedium">
				PURCHASE ORDER {purOrder.name}
			</Text>
			<View
				style={{
					display: "flex",
					flexDirection: "column",
					rowGap: 9,
					paddingVertical: 5,
					paddingHorizontal: 10,
				}}
			>
				{purOrder.items.map((item) => (
					<OrderItem key={item.name} item={item} />
				))}
			</View>
			<View style={styles.chip_view}>
				<LeoFreshChip
					text={`Delivery Date : ${format(
						purOrder.schedule_date,
						"yyyy-MM-dd"
					)} `}
				/>
				<LeoFreshChip
					text={`Created : ${format(
						purOrder.creation,
						"yyyy-MM-dd HH:mm:ss"
					)} `}
				/>
				<LeoFreshChip text={`Created By : ${purOrder.owner}`} />
				<LeoFreshChip
					text={`% Received : ${purOrder.per_received.toFixed(2)} %`}
				/>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	no_item: {
		padding: 20,
		alignItems: "center",
	},
	chip_view: {
		display: "flex",
		flexDirection: "row",
		rowGap: 9,
		flexWrap: "wrap",
	},
});
