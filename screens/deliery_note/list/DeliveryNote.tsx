import { appColors } from "@/constants";
import { useListDeliverNotes } from "@/hooks/delivery.note";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { KeyboardAvoidingView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Text, TextInput } from "react-native-paper";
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
				<Text
					variant="titleLarge"
					style={{
						color: appColors.colors.primary,
						fontSize: 24,
						padding: 4,
					}}
				>
					Delivery Notes
				</Text>
				<Text
					variant="titleMedium"
					style={{
						fontSize: 12,
						color: appColors.colors.onSurfaceVariant,
						marginHorizontal: 10,
					}}
				>
					All delivery notes sorted by date with the newest at the top. Search
					for a specific delivery note by the{" "}
					<Text style={{ fontWeight: "bold" }}> Name of the Customer</Text>.
				</Text>
				<TextInput
					theme={{ roundness: 20, mode: "adaptive" }}
					style={{ marginBottom: 8, marginTop: 10 }}
					left={<TextInput.Icon icon="magnify" />}
					mode="outlined"
					placeholder="Search For Delivery Note By Customer"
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
		backgroundColor: appColors.colors.inversePrimary, // The dark blue color
		height: 180, // Set a fixed height
		paddingHorizontal: 15,
		paddingTop: 15,
	},
});
