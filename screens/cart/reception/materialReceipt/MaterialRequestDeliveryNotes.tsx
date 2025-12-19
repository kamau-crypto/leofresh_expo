import { LeoFreshPickerSearchFormField } from "@/components";
import { useListDeliverNotes } from "@/hooks/delivery.note";
import { useProfileStore } from "@/store/profile";
import { formatDistance } from "date-fns";
import React, { useMemo } from "react";
import { FieldError, useFormContext } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export function MaterialRequestDeliveryNotes({
	materialRequestName,
}: {
	materialRequestName: string;
}) {
	const {
		control,
		setValue,
		getValues,
		formState: { errors },
	} = useFormContext();

	const { profile } = useProfileStore();
	const { data: delivery_notes } = useListDeliverNotes({
		filters: [
			["customer", "=", profile!.customer],
			["status", "=", "Draft"],
		],
	});

	const deliveryNotesOptions = useMemo(() => {
		if (!delivery_notes) {
			return [];
		}
		return delivery_notes.map((dn) => ({
			value: `${dn.name} - ${formatDistance(new Date(dn.posting_date), new Date())}`,
			_id: dn.name,
		}));
	}, [delivery_notes]);

	return (
		<View style={styles.selectorStyling}>
			<Text>Select A Delivery Note</Text>
			<LeoFreshPickerSearchFormField
				control={control}
				name="delivery_note"
				arrayList={deliveryNotesOptions}
				error={errors.delivery_note && (errors.delivery_note as FieldError)}
				label={"Select Delivery Note"}
				value={getValues("delivery_note") ?? ""}
				searchText="Search for the delivery Note"
				selectedArrayList={[]}
				multiEnable={false}
				setValue={setValue}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	selectorStyling: {
		padding: 8,
		display: "flex",
		flexDirection: "column",
		rowGap: "4",
		borderRadius: 15,
	},
});
