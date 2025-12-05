import { appColors } from "@/constants";
import { useListDeliverNotes } from "@/hooks/delivery.note";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { KeyboardAvoidingView, StyleSheet, View } from "react-native";
import { ActivityIndicator, TextInput } from "react-native-paper";
import { ListDeliveryNote } from "./ListDeliveryNote";

// Provide a search for the list of delivery Notes...
// Upon the selection of one, get the details and present them to mark
// as finalized, based on the current's user credentials. Their work should be just search...
export function DeliveryNote() {
	const [searchTerm, setSearchTerm] = useState<string | undefined>(undefined);
	const [filters, setFilters] = useState<string[][] | undefined>(undefined);
	const { data, isLoading, refetch, isRefetching } = useListDeliverNotes({
		filters: filters,
	});

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, [])
	);

	useEffect(() => {
		const rerunQuery = () => {
			if (searchTerm) {
				setTimeout(() => {
					setFilters([["customer", "like", `%${searchTerm}%`]]);
				}, 2000);
			}
		};
		rerunQuery();
	}, [searchTerm]);

	const memoizedData = useMemo(() => {
		if (!data) {
			return [];
		}
		return data;
	}, [data]);

	const handleSetSearchTerm = useCallback((text: string) => {
		setSearchTerm(text);
	}, []);
	const handleClearSearchTerm = () => {
		setSearchTerm(undefined);
		setFilters(undefined);
	};

	if (isLoading) {
		return <ActivityIndicator size={"small"} />;
	}

	return (
		<KeyboardAvoidingView style={styles.container}>
			<View style={styles.header}>
				<TextInput
					style={{ marginBottom: 8, marginTop: 10 }}
					label="Search Delivery Note"
					left={<TextInput.Icon icon="magnify" />}
					mode="outlined"
					placeholder="Search For Delivery Note customer"
					right={
						<TextInput.Icon
							icon="close-circle"
							onPress={handleClearSearchTerm}
						/>
					}
					onChangeText={handleSetSearchTerm}
					value={searchTerm ?? ""}
				/>
			</View>
			<ListDeliveryNote
				data={memoizedData}
				refetch={refetch}
				isRefetching={isRefetching}
			/>
		</KeyboardAvoidingView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		gap: 8,
	},
	header: {
		backgroundColor: appColors.colors.onSurfaceVariant, // The dark blue color
		height: 150, // Set a fixed height
		paddingHorizontal: 15,
		paddingTop: 15,
	},
});
