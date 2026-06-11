import { LeoFreshChip } from "@/components";
import {
	useGetAssociatedDeliveryNote,
	useGetMaterialRequestDetail,
} from "@/hooks/order";
import { format } from "date-fns";
import React, { useMemo } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { Icon, Text } from "react-native-paper";
import { OrderItem } from "./OrderItem";

export function MaterialRequestDetails({ req_name }: { req_name: string }) {
	const { isLoading, data } = useGetMaterialRequestDetail({ name: req_name });
	const { isLoading: isDNLoading, data: dnData } = useGetAssociatedDeliveryNote(
		{ name: req_name }
	);

	const { matReqItem, deliveries } = useMemo(() => {
		if (!data || !dnData) return { matReqItem: null, deliveries: null };
		if (dnData.length === 0)
			return {
				matReqItem: data,
				deliveries: [],
			};
		const deliveryNotes = dnData.map((dn) => ({ name: dn.name }));
		return { matReqItem: data, deliveries: deliveryNotes };
	}, [data, dnData]);

	if (isLoading) {
		return <ActivityIndicator size={"small"} />;
	}

	if (!matReqItem) {
		return (
			<View style={styles.no_item}>
				<Icon source="close-circle" size={50} color="gray" />
				<Text>Material Request Details not found.</Text>
			</View>
		);
	}

	return (
		<ScrollView contentContainerStyle={{ flex: 1, width: "100%", padding: 6 }}>
			<Text style={{ textAlign: "center" }} variant="titleMedium">
				Material Request {matReqItem.name}
			</Text>
			<View
				style={{
					marginTop: 10,
					paddingHorizontal: 10,
					padding: 4,
					flexDirection: "row",
					justifyContent: "space-between",
					borderRadius: 5,
				}}
			>
				<Text style={{ marginBottom: 10 }} variant="bodyMedium">
					From: {matReqItem.set_from_warehouse.replace(/\s*-\s*[^-]*$/, "")}
				</Text>
				<Text style={{ marginBottom: 10 }} variant="bodyMedium">
					To: {matReqItem.set_warehouse.replace(/\s*-\s*[^-]*$/, "")}
				</Text>
			</View>
			<View
				style={{
					marginBottom: 10,
					paddingHorizontal: 10,
					width: "auto",
					flexDirection: "row",
					flexWrap: "wrap",
					justifyContent: "space-between",
				}}
			>
				<LeoFreshChip text={`Status: ${matReqItem.status}`} variant="info" />
				{isDNLoading ? (
					<ActivityIndicator size="small" />
				) : deliveries && deliveries.length > 0 ? (
					deliveries.map((dn) => (
						<LeoFreshChip
							key={dn.name}
							variant="success"
							text={`Delivery Note : ${dn.name}`}
						/>
					))
				) : (
					<LeoFreshChip text={`No Delivery Note Linked`} variant="error" />
				)}
			</View>
			<View
				style={{
					display: "flex",
					flexDirection: "column",
					rowGap: 9,
					paddingVertical: 5,
					paddingHorizontal: 10,
				}}
			>
				{matReqItem.items.map((item) => (
					<OrderItem key={item.name} item={item} />
				))}
			</View>
			<View style={styles.chip_view}>
				<LeoFreshChip
					text={`Delivery Date : ${format(
						matReqItem.schedule_date,
						"yyyy-MM-dd"
					)} `}
				/>
				<LeoFreshChip
					text={`Date : ${format(matReqItem.creation, "yyyy-MM-dd HH:mm:ss")} `}
				/>
				<LeoFreshChip text={`Created By : ${matReqItem.owner}`} />
				<LeoFreshChip
					text={`% Received : ${matReqItem.per_ordered.toFixed(2)} %`}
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
