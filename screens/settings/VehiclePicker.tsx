import { LeoFreshSelectorWSearch } from "@/components";
import { useListVehicles } from "@/hooks/vehicle";
import { useVehicleStore } from "@/store/vehicle";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";
import {
	type ListItem,
	type SelectedItem,
} from "react-native-paper-select/lib/typescript/interface/paperSelect.interface";
import { settingsStyles } from "./styles";

export function VehiclePicker() {
	const { updateVehicle, vehicle } = useVehicleStore();
	const { data: vehicles, isLoading } = useListVehicles();
	const [value, setValue] = useState(() => vehicle?.number_plate ?? "");
	const router = useRouter();
	const [selectedList, setSelectedList] = useState<ListItem[]>([
		{
			_id: vehicle?.number_plate ?? "",
			value: `${vehicle ? vehicle.make : ""} - ${vehicle?.number_plate ?? ""}`,
		},
	]);
	const [error, setError] = useState<string | null>(
		"Pick a Delivery Vehicle to proceed"
	);

	useEffect(() => {
		if (vehicle) {
			setValue(vehicle.number_plate);
			setError(null);
		}
	}, [vehicle]);

	// Memoize the vehicle list transformation
	const listedVehicles = useMemo(() => {
		if (!vehicles) {
			return [];
		}
		return vehicles.map(({ make, license_plate }) => ({
			_id: license_plate,
			value: `${make} - ${license_plate}`,
		}));
	}, [vehicles]);

	const handleVehicleSelection = useCallback(
		(item: SelectedItem): void => {
			const selectedVehicle = vehicles?.find(
				(v) => v.license_plate === item.selectedList[0]._id
			);

			if (selectedVehicle) {
				updateVehicle({
					make: selectedVehicle.make,
					number_plate: selectedVehicle.license_plate,
				});

				setValue(item.selectedList[0].value);
				setSelectedList(item.selectedList);
				setError("");
				setTimeout(() => {
					router.replace("/(protected)/(tabs)/delivery_note");
				}, 100);
			} else {
				setError("Vehicle not found");
			}
		},
		[vehicles, updateVehicle]
	);

	return (
		<View style={{ ...settingsStyles.heading, gap: 8, elevation: 1 }}>
			<Text variant="bodyMedium" style={{ textAlign: "center" }}>
				Pick a Delivery Vehicle to continue
			</Text>
			<LeoFreshSelectorWSearch
				label={value.trim().length > 1 ? "" : "Select a Vehicle"}
				arrayList={listedVehicles}
				selectedArrayList={selectedList}
				multiEnable={false}
				hideSearchBox={true}
				value={value}
				onSelection={handleVehicleSelection}
			/>
			{error ? (
				<Text variant="bodySmall" style={{ color: "red" }}>
					{error}
				</Text>
			) : null}
		</View>
	);
}
