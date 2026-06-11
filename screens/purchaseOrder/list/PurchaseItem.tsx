import { LeoFreshMenuOptions, useLeoFreshTheme } from "@/components";
import { appColors } from "@/constants";
import { MaterialRequest, PurchaseOrder } from "@/services";
import { formatToLocalCurrency } from "@/utils/format";
import { format } from "date-fns";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Card, IconButton, Text } from "react-native-paper";
import { CompileChipStatus } from "./Chip";
import {
	isPurchaseOrder,
	MaterialRequestWithOrigin,
	PurchaseOrderWithOrigin,
} from "./hooks/guard";
import { useGenerateInternalProcMenuItems } from "./hooks/ord.item";
import { useGeneratePurchaseOrderMenuItems } from "./hooks/po.item";
import { Percent } from "./Percent";

export function PurchaseItem({
	items,
	purchaseOrder,
	materialRequest,
	refetch,
}: {
	items: PurchaseOrderWithOrigin | MaterialRequestWithOrigin;
	purchaseOrder: PurchaseOrder;
	materialRequest: MaterialRequest;
	refetch: () => void;
}) {
	if (isPurchaseOrder(items)) {
		return (
			<PurchaseOrderItem
				refetch={refetch}
				items={items}
				purchaseOrder={purchaseOrder}
			/>
		);
	} else {
		return (
			<MaterialRequestItem
				refetch={refetch}
				items={items}
				materialRequest={materialRequest}
			/>
		);
	}
}

function PurchaseOrderItem({
	items,
	purchaseOrder,
	refetch,
}: {
	items: PurchaseOrderWithOrigin;
	purchaseOrder: PurchaseOrder;
	refetch: () => void;
}) {
	const [visible, setVisible] = useState(false);
	const router = useRouter();

	const openMenu = () => setVisible((prev) => !prev);

	const closeMenu = () => setVisible(false);

	const { options } = useGeneratePurchaseOrderMenuItems({
		item: items,
		purchaseOrder,
		refetch,
		closeMenu,
	});
	const handleCardPress = () => {
		router.push(`/(protected)/(tabs)/purchases/${items.name}`);
	};

	return (
		<View
			style={{
				width: "100%",
				padding: 8,
				paddingHorizontal: 15,
			}}
		>
			<Card
				style={{ backgroundColor: appColors.colors.tertiaryContainer }}
				onPress={handleCardPress}
			>
				<Card.Title
					title={items.name}
					titleStyle={{
						fontWeight: "bold",
						fontSize: 16,
					}}
					style={{
						alignItems: "center",
					}}
					right={(props) => (
						<LeoFreshMenuOptions
							menuItems={options}
							visible={visible}
							closeMenu={closeMenu}
							Anchor={() => (
								<IconButton
									{...props}
									icon="dots-vertical"
									onPress={openMenu}
								/>
							)}
						/>
					)}
				/>
				<Card.Content
					style={{ display: "flex", flexDirection: "column", rowGap: 10 }}
				>
					<Percent per={items.per_received} />
					<View style={styles.cardItems}>
						<Text style={{ fontWeight: "bold" }}>{items.supplier}</Text>
						<Text style={{ fontWeight: "bold" }}> | </Text>
						<Text style={{ fontWeight: "bold" }}>
							{" "}
							{items.per_received.toFixed(1)} % Received
						</Text>
						<Text style={{ fontWeight: "bold" }}> | </Text>
						<Text style={{ fontWeight: "bold" }}>
							{formatToLocalCurrency(items.grand_total)}
						</Text>
					</View>
					<Text>{format(new Date(items.creation), "yyyy-MM-dd HH:ss")}</Text>
					<CompileChipStatus status={items.status} />
				</Card.Content>
			</Card>
		</View>
	);
}

function MaterialRequestItem({
	items,
	materialRequest,
	refetch,
}: {
	items: MaterialRequestWithOrigin;
	materialRequest: MaterialRequest;
	refetch: () => void;
}) {
	const router = useRouter();
	const [visible, setVisible] = useState(false);
	const { theme } = useLeoFreshTheme();

	const openMenu = () => setVisible((prev) => !prev);
	const closeMenu = () => setVisible(false);
	const { options } = useGenerateInternalProcMenuItems({
		item: items,
		materialRequest,
		refetch,
		closeMenu,
	});

	const handleCardPress = () => {
		router.push(`/(protected)/material_requests/${items.name}`);
	};

	return (
		<View
			style={{
				width: "100%",
				maxHeight: "auto",
				paddingHorizontal: 15,
				padding: 8,
			}}
		>
			<Card
				style={{
					backgroundColor: theme.colors.primaryContainer,
				}}
				onPress={handleCardPress}
			>
				<Card.Title
					title={items.name}
					titleStyle={{
						fontWeight: "bold",
						flexDirection: "row",
						fontSize: 16,
						alignItems: "center",
						alignContent: "center",
					}}
					right={(props) => (
						<LeoFreshMenuOptions
							menuItems={options}
							visible={visible}
							closeMenu={closeMenu}
							Anchor={() => (
								<IconButton
									{...props}
									icon="dots-vertical"
									onPress={openMenu}
								/>
							)}
						/>
					)}
				/>
				<Card.Content style={{ flexDirection: "column", rowGap: 5 }}>
					<Percent
						per={items.per_ordered > 0 ? +items.per_ordered.toFixed(2) : 0}
					/>
					<View style={styles.cardItems}>
						<Text style={{ fontWeight: "bold" }}>
							From : {items.from_warehouse.replace(/\s*-\s*[^-]*$/, "")}
						</Text>
						<Text style={{ fontWeight: "bold" }}>
							To : {items.set_warehouse.replace(/\s*-\s*[^-]*$/, "")}
						</Text>
						<Text style={{ fontWeight: "bold" }} variant="bodySmall">
							{items.material_request_type}
						</Text>
					</View>
					<Text>{format(new Date(items.creation), "yyyy-MM-dd HH:ss")}</Text>
					<CompileChipStatus status={items.status} />
				</Card.Content>
			</Card>
		</View>
	);
}

const styles = StyleSheet.create({
	cardItems: {
		flexDirection: "row",
		justifyContent: "space-between",
		fontWeight: "bold",
		flexWrap: "wrap",
		width: "100%",
		marginBottom: 4,
	},
});
