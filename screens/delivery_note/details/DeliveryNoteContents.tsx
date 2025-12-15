import { appColors, GetDeliveryNoteDetails } from "@/constants";

import { showSnackBar } from "@/components";
import { useUpdateDeliveryNote } from "@/hooks/delivery.note";
import { useUserStore } from "@/store/user";
import { useVehicleStore } from "@/store/vehicle";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { DeliveryNoteSignatureWrapper } from "./DeliveryNoteSignatureWrapper";
import { deliveryNoteSchema } from "./schema";

export function DeliveryNoteContents({
	delivery_data,
}: {
	delivery_data: GetDeliveryNoteDetails;
}) {
	const [scrollable, setScrollable] = useState<boolean>(true);
	const { vehicle } = useVehicleStore();
	const router = useRouter();
	const { user } = useUserStore();
	const { setError, formState, clearErrors, handleSubmit, setValue } = useForm({
		resolver: zodResolver(deliveryNoteSchema),
		defaultValues: {
			signature: delivery_data.delivery_signature || "",
		},
	});
	const { markasDelivered, isPending } = useUpdateDeliveryNote();

	// const handleSignature = useCallback((signature: string) => {
	// 	if (!signature) {
	// 		setError("signature", {
	// 			type: "manual",
	// 			message: "Signature cannot be empty",
	// 		});
	// 		return;
	// 	}
	// 	clearErrors("signature");
	// 	router.push("/(protected)/(tabs)/delivery_note");
	// }, []);

	const handleSign = useCallback(async (data: { signature: string }) => {
		console.log("Submitting signature:", data.signature);
		await markasDelivered({
			name: delivery_data.name,
			driver_name:
				delivery_data.driver_name || user?.full_name || user?.email || "Guest",
			vehicle_no: delivery_data.vehicle_no || vehicle?.number_plate || "N/A",
			delivery_signature: data.signature,
		});
		clearErrors("signature");
		router.push("/(protected)/(tabs)/delivery_note");
		showSnackBar({ message: `Delivery Note ${delivery_data.name} Completed` });
	}, []);

	return (
		<ScrollView style={styles.container} scrollEnabled={scrollable}>
			<View style={styles.detailsContainer}>
				<View style={styles.header}>
					<View>
						<Text style={styles.headerLabel}>DELIVERY NOTE</Text>
						<Text style={styles.headerTitle}>{delivery_data.name}</Text>
					</View>
				</View>
				<View style={styles.scrollContent}>
					<View style={styles.card}>
						<Text style={styles.sectionTitle}>Customer</Text>
						<Text style={styles.customerName}>{delivery_data.customer}</Text>
						<View style={styles.row}>
							<Text style={styles.metaText}>📅 {delivery_data.creation}</Text>
							<Text style={styles.metaText}>
								🚛 {delivery_data.vehicle_no ?? "N/A"}
							</Text>
						</View>
					</View>

					{/* Items Summary */}
					<View style={styles.card}>
						<Text style={styles.sectionTitle}>
							Items ({delivery_data.total_qty} Total)
						</Text>
						{delivery_data.items.map((item, index) => (
							<View key={index} style={styles.itemRow}>
								<View style={{ flex: 1 }}>
									<Text style={styles.itemName}>{item.item_name}</Text>
								</View>
								<Text style={styles.itemQty}>x{item.qty}</Text>
								<Text style={styles.itemPrice}>{item.net_amount}</Text>
							</View>
						))}

						<View style={styles.divider} />

						<View style={styles.totalRow}>
							<Text style={styles.totalLabel}>Grand Total</Text>
							<Text style={styles.totalValue}>
								{delivery_data.currency} {delivery_data.total}
							</Text>
						</View>
					</View>
					<DeliveryNoteSignatureWrapper
						setError={setError}
						setValue={setValue}
						setDisableScroll={setScrollable}
						error={formState.errors.signature}
						status={delivery_data.status}
						signed={delivery_data.delivery_signature}
					/>
					<View style={styles.submit_button_container}>
						{delivery_data.status === "Draft" && (
							<Button
								onPress={handleSubmit(handleSign)}
								loading={isPending}
								disabled={isPending}
								mode="contained"
							>
								Complete Delivery
							</Button>
						)}
					</View>
				</View>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		height: "100%",
		width: "100%",
		paddingHorizontal: 20,
		backgroundColor: appColors.colors.background,
	},
	contentContainer: {
		paddingHorizontal: 20,
		paddingTop: 20,
		paddingBottom: 40,
	},
	detailsContainer: {
		flex: 1,
	},
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "flex-start",
		marginBottom: 15,
	},
	headerLabel: {
		fontSize: 12,
		color: appColors.colors.onSurface,
		fontWeight: "600",
		letterSpacing: 1,
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: "800",
		color: appColors.colors.onSurface,
	},
	statusBadge: {
		backgroundColor: appColors.colors.primary,
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
	},
	statusText: {
		color: appColors.colors.onPrimary,
		fontWeight: "700",
		fontSize: 12,
	},
	scrollContent: {
		paddingBottom: 20,
	},
	signatureImage: {
		minWidth: 300,
		height: 150,
		marginVertical: 10,
	},
	card: {
		backgroundColor: appColors.colors.surface,
		borderRadius: 12,
		padding: 16,
		marginBottom: 12,
		shadowColor: appColors.colors.onSurface,
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.05,
		shadowRadius: 4,
		elevation: 2,
	},
	sectionTitle: {
		fontSize: 13,
		color: appColors.colors.onSurface,
		fontWeight: "600",
		marginBottom: 8,
		textTransform: "uppercase",
	},
	customerName: {
		fontSize: 18,
		fontWeight: "700",
		color: "#334155",
		marginBottom: 6,
	},
	row: {
		flexDirection: "row",
		gap: 15,
	},
	metaText: {
		fontSize: 14,
		color: "#64748B",
	},
	itemRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingVertical: 8,
		borderBottomWidth: 1,
		borderBottomColor: "#F1F5F9",
	},
	itemName: {
		fontSize: 14,
		color: "#334155",
		fontWeight: "500",
	},
	itemQty: {
		fontSize: 14,
		color: "#64748B",
		fontWeight: "600",
		width: 40,
		textAlign: "center",
	},
	itemPrice: {
		fontSize: 14,
		color: "#334155",
		width: 80,
		textAlign: "right",
	},
	divider: {
		height: 1,
		backgroundColor: appColors.colors.onSurface,
		marginVertical: 10,
	},
	totalRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: 4,
	},
	totalLabel: {
		fontSize: 16,
		fontWeight: "600",
		color: "#334155",
	},
	totalValue: {
		fontSize: 20,
		fontWeight: "800",
		color: "#0F172A",
	},
	submit_button_container: {
		marginTop: "65%",
		marginBottom: 20,
	},
});
