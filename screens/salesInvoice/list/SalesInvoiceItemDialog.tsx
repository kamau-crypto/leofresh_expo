import { NotFound } from "@/components/illustrations";
import { SalesInvoiceItem } from "@/constants";
import { useGetSalesInvoice } from "@/hooks/sales.invoice";
import { CustomChip } from "@/screens/internalOrder/list/Chip";
import { formatToLocalCurrency } from "@/utils/format";
import { format } from "date-fns";
import React, { useMemo } from "react";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";
import {
	ActivityIndicator,
	Dialog,
	Divider,
	Portal,
	Text,
} from "react-native-paper";

export function SalesInvoiceItemDetails({ inv_name }: { inv_name: string }) {
	const { salesInvoice, isLoading } = useGetSalesInvoice({ inv_name });

	const invItems = useMemo(() => {
		if (!salesInvoice) return undefined;
		return salesInvoice;
	}, [salesInvoice]);

	if (isLoading) {
		return <ActivityIndicator size={"small"} />;
	}

	if (!invItems) {
		return <NotFound />;
	}

	return (
		<ScrollView contentContainerStyle={{ flex: 1, width: "100%", padding: 20 }}>
			<Text style={{ textAlign: "center" }} variant="titleMedium">
				Sales Invoice {invItems.name}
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
				{invItems.items.map((item) => (
					<View key={item.name}>
						<InvoiceItem item={item} />
						<Divider bold={true} />
					</View>
				))}
			</View>
			<View
				style={{
					display: "flex",
					flexDirection: "row",
					columnGap: 2,
					rowGap: 5,
					flexWrap: "wrap",
				}}
			>
				<CustomChip
					text={` Total : ${formatToLocalCurrency(invItems.total)}`}
				/>
				<CustomChip
					text={`Mpesa : ${formatToLocalCurrency(invItems.mpesa_amount)}`}
				/>
				<CustomChip
					text={` Cash : ${formatToLocalCurrency(invItems.cash_amount)} `}
				/>
				<Divider style={{ height: 4 }} />
				<CustomChip text={`Weather : ${invItems.weather}`} />

				<CustomChip
					text={`Created : ${format(
						invItems.creation,
						"yyyy-MM-dd HH:mm:ss"
					)} `}
				/>
				<CustomChip
					text={`Posted : ${format(
						invItems.posting_date,
						"yyyy-MM-dd HH:mm:ss"
					)} `}
				/>
				<CustomChip
					text={`Due : ${format(invItems.due_date, "yyyy-MM-dd HH:mm:ss")} `}
				/>
				<CustomChip text={`Created By : ${invItems.owner}`} />
			</View>
		</ScrollView>
	);
}

function InvoiceItem({ item }: { item: SalesInvoiceItem }) {
	return (
		<View
			style={{
				display: "flex",
				flexDirection: "row",
				flexWrap: "wrap",
				alignItems: "center",
				justifyContent: "space-around",
				padding: 3,
			}}
		>
			<Text>
				{`${item.qty} ${item.stock_uom}`}
				{item.qty > 1 ? "s" : null}
			</Text>
			<Text>{item.item_name}</Text>
			<Text>@{`${item.rate}`}</Text>
			<Text>{` = ${item.amount}`}</Text>
		</View>
	);
}

export const OrderItemsDialog = ({
	Component,
	hideDialog,
	visible,
	style,
}: {
	Component: React.ComponentType;
	hideDialog: () => void;
	visible: boolean;
	style: StyleProp<ViewStyle>;
}) => {
	return (
		<Portal>
			<Dialog
				style={{ display: "flex", maxHeight: "95%" }}
				visible={visible}
				onDismiss={hideDialog}
			>
				<Dialog.Content style={style}>
					<ScrollView>
						<Component />
					</ScrollView>
				</Dialog.Content>
			</Dialog>
		</Portal>
	);
};
