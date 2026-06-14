import {
	LeoFreshDatePicker,
	LeoFreshFieldForm,
	LeoFreshPickerFormField,
	useSnackbar,
} from "@/components";
import {
	appColors,
	CreateStockMovementEntry,
	CreateStockMovementEntryItem,
	ReadSingleMaterialRequestData,
} from "@/constants";
import { useListVehicles } from "@/hooks/vehicle";
import { StockTransfer } from "@/services/stock.transfer";
import { useProfileStore } from "@/store/profile";
import { useMaterialReceptionStore } from "@/store/receptionstore";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays } from "date-fns";
import { useRouter } from "expo-router";
import { useBottomTabBarHeight } from "expo-router/js-tabs";
import React, { useMemo, useState } from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import {
	KeyboardAvoidingView,
	ScrollView,
	StyleSheet,
	View,
} from "react-native";
import { Button, Text } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CreatePurchaseInvoice } from "../schema";
import { MaterialRequestDeliveryNotes } from "./MaterialRequestDeliveryNotes";
import { createStockMovementEntry } from "./schema";

export function MaterialReceptionItems({
	items,
}: {
	items: ReadSingleMaterialRequestData;
}) {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [stockTransferItems, setStockTransferItems] =
		useState<ReadSingleMaterialRequestData>(items);
	const { profile } = useProfileStore();

	const stockTransfer = new StockTransfer({ docType: "Stock Entry" });

	const { data: vehicles, isLoading: vehiclesLoading } = useListVehicles();

	const bottom = useBottomTabBarHeight();

	const { itemsToView, activeVehicles } = useMemo(() => {
		const itemsToView: CreateStockMovementEntryItem[] =
			stockTransferItems.items.map(
				({
					qty,
					uom,
					name,
					item_code,
					received_qty,
					from_warehouse,
					conversion_factor,
					rate,
					warehouse,
				}) => ({
					qty: qty - received_qty,
					uom,
					item_name: name,
					item_code,
					s_warehouse: from_warehouse,
					t_warehouse: warehouse,
					basic_rate: rate,
					conversion_factor,
					cost_center: profile!.cost_center,
				})
			);
		if (!vehicles) {
			return { activeVehicles: [], itemsToView, delivery_note: [] };
		}

		const vehicleOptions = vehicles.map(({ make, license_plate }) => ({
			value: license_plate,
			label: `${make} - ${license_plate}`,
		}));

		return { itemsToView, activeVehicles: vehicleOptions };
	}, [items, vehicles]);

	const defaultValues: CreateStockMovementEntry = {
		delivery_note: "",
		driver_name: "",
		material_request: items.name,
		items: itemsToView,
		reg_no: "",
		stock_entry_type: "Material Transfer",
	};

	const methods = useForm<CreateStockMovementEntry>({
		defaultValues,
		resolver: zodResolver(createStockMovementEntry),
	});
	const {
		handleSubmit,
		control,
		formState: { errors },
	} = methods;
	const { show } = useSnackbar();
	const router = useRouter();
	const { clearReceptionCart } = useMaterialReceptionStore();

	const handleCreateStockEntry = async (data: CreateStockMovementEntry) => {
		setIsLoading(true);
		const deliveredItems = data.items.filter((d) => d.qty > 0);

		const stockItems = deliveredItems.map((item) => ({
			...item,
			material_request: items.name,
			from_warehouse: item.s_warehouse,
			to_warehouse: item.t_warehouse,
			material_request_item: item.item_name,
			cost_center: item.cost_center || profile!.cost_center,
		}));

		const receivedStockItems = {
			...data,
			items: stockItems,
			from_warehouse: items.set_from_warehouse || profile!.source_warehouse,
			to_warehouse: profile!.warehouse_name,
			delivery_note_no: data.delivery_note,
		};
		//Create a Purchase Receipt
		const stockTranfer = await stockTransfer.transferStock({
			data: receivedStockItems,
		});

		if (stockTranfer.name || items.per_received === 100) {
			setIsLoading(false);
			clearReceptionCart();
			router.replace("/(protected)/(tabs)/purchases");
			show({ message: "Stock Updated Successfully" });
		} else {
			clearReceptionCart();
			setIsLoading(false);
			show({ message: "Stock Updated Successfully" });
			router.replace("/(protected)/(tabs)/purchases");
		}
		return;
	};

	return (
		<ScrollView style={styles.container}>
			<FormProvider {...methods}>
				<KeyboardAvoidingView>
					<DeliveryDatePicker />
					<View style={styles.list}>
						{/* <LeoFreshFieldForm<CreateStockMovementEntry>
							labelText="Delivery Note"
							style={styles.input}
							name="delivery_note"
							control={control}
							error={errors.delivery_note}
							defaultValue={defaultValues.delivery_note}
							dense={true}
						/> */}
						<MaterialRequestDeliveryNotes materialRequestName={items.name} />
						<LeoFreshFieldForm<CreateStockMovementEntry>
							style={styles.input}
							labelText="Driver Name"
							name="driver_name"
							control={control}
							error={errors.driver_name}
							dense={true}
						/>
						<View>
							<Text style={styles.text}>Select Vehicle Number Plate</Text>
							<LeoFreshPickerFormField<CreateStockMovementEntry>
								items={activeVehicles}
								style={styles.input}
								name="reg_no"
								control={control}
								error={errors.reg_no}
							/>
						</View>
					</View>
					<View style={styles.listItems}>
						{items.items.map(({ image, item_name, qty, rate, uom }, i) => (
							<View key={item_name} style={styles.item}>
								<View style={{ display: "flex", flexDirection: "column" }}>
									<Text variant="titleLarge">{item_name}</Text>
									<Text variant="bodyMedium">{uom}</Text>
								</View>
								<LeoFreshFieldForm<CreateStockMovementEntry>
									labelText="Quantity"
									name={`items.${i}.qty`}
									disabled={qty === 0 ? true : false}
									control={control}
									error={errors.items && errors.items[i]?.qty}
									keyBoardType="numeric"
									dense={true}
									defaultValue={qty}
								/>
							</View>
						))}
					</View>
					<Button
						loading={isLoading}
						disabled={isLoading}
						style={{ padding: 4, marginTop: 10, marginBottom: bottom }}
						mode="contained"
						onPress={handleSubmit(handleCreateStockEntry)}
					>
						Submit
					</Button>
				</KeyboardAvoidingView>
			</FormProvider>
		</ScrollView>
	);
}

function DeliveryDatePicker() {
	const {
		setValue,
		getValues,
		formState: { errors },
	} = useFormContext<CreatePurchaseInvoice>();
	const updateDate = (date: Date | undefined) => {
		//update the formik value with the proper values...
		setValue("delivery_date", date ?? new Date());
	};
	return (
		<SafeAreaProvider>
			<View
				style={{
					padding: 4,
					backgroundColor: appColors.colors.onPrimary,
					gap: 8,
				}}
			>
				<Text variant="titleMedium">Delivery Date</Text>
				<LeoFreshDatePicker
					locale="en"
					value={new Date()}
					onChange={updateDate}
					style={{ width: 200 }}
					minimumDate={new Date()}
					maximumDate={addDays(new Date(), 5)}
				/>
				{errors.delivery_date && (
					<Text style={{ color: "red" }}>{errors.delivery_date.message}</Text>
				)}
			</View>
		</SafeAreaProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingTop: 4,
		display: "flex",
		flexDirection: "column",
		width: "100%",
		height: "auto",
		gap: 5,
		paddingHorizontal: 10,
	},
	list: {
		display: "flex",
		flexDirection: "column",
		width: "auto",
		minWidth: 200,
		gap: 3,
		alignItems: "stretch",
	},
	item: {
		display: "flex",
		flexDirection: "row",
		paddingHorizontal: 10,
		justifyContent: "space-between",
		alignItems: "center",
	},
	input: {
		width: "auto",
	},
	text: {
		fontWeight: "bold",
	},
	listItems: {
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		alignContent: "center",
		gap: 5,
		borderRadius: 5,
		backgroundColor: appColors.colors.onPrimary,
	},
});
