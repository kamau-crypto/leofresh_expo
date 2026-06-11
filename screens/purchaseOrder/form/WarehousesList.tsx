import { LeoFreshPickerSearchFormField } from "@/components";
import { appColors } from "@/constants";
import { useGetWarehouses } from "@/hooks/warehouse";
import { useMemo } from "react";
import { FieldError, useFormContext } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export function WarehousesList({
	source_warehouse,
}: {
	source_warehouse: string;
}) {
	const {
		control,
		formState: { errors },
		getValues,
		setValue,
	} = useFormContext();
	const { data: warehouses } = useGetWarehouses();
	const warehousesList = useMemo(() => {
		if (!warehouses) return [];
		return warehouses.map((wh) => ({
			label: wh.name,
			value: wh.name,
			_id: wh.name,
		}));
	}, [warehouses]);
	return (
		<View style={styles.selectorStyling}>
			<Text style={styles.labelText}>Select the Source Warehouse</Text>
			<LeoFreshPickerSearchFormField
				control={control}
				name={"set_from_warehouse"}
				searchText="Search for the source warehouse"
				arrayList={warehousesList}
				error={
					errors.set_from_warehouse && (errors.set_from_warehouse as FieldError)
				}
				label={"Select the Source Warehouse"}
				value={getValues(`set_from_warehouse`) ?? source_warehouse}
				selectedArrayList={[]}
				multiEnable={false}
				setValue={setValue}
			/>
			<Text
				style={{
					...styles.labelText,
					marginBottom: 4,
					marginTop: -6,
					fontSize: 12,
					color: appColors.colors.outline,
				}}
				variant="labelSmall"
			>
				If none is selected, check with Management before proceeding
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	selectorStyling: {
		padding: 4,
		display: "flex",
		flexDirection: "column",
		rowGap: 4,
		borderRadius: 10,
		elevation: 1,
		backgroundColor: "white",
	},
	labelText: {
		marginHorizontal: 10,
		marginBottom: -4,
	},
});
