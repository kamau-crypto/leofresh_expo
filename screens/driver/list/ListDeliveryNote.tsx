import { NotFound } from "@/components/illustrations";
import {
	appColors,
	DeliveryNoteList,
	DeliveryNoteList as DeliveryNoteListInterface,
} from "@/constants";
import { FlashList } from "@shopify/flash-list";
import { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { DeliveryNoteItem } from "./DeliveryNoteItem";

export function ListDeliveryNote({
	data,
	refetch,
	isRefetching,
}: {
	data: DeliveryNoteListInterface[];
	refetch: (
		options?: RefetchOptions | undefined
	) => Promise<QueryObserverResult<DeliveryNoteList[], Error>>;
	isRefetching: boolean;
}) {
	return (
		<ScrollView
			scrollEnabled={!isRefetching}
			scrollsToTop={true}
			style={styles.container}
			refreshControl={
				<RefreshControl refreshing={isRefetching} onRefresh={() => refetch()} />
			}
		>
			<FlashList
				ListEmptyComponent={() => (
					<View style={{ flex: 1, height: "100%" }}>
						<View style={styles.notFoundContainer}>
							<NotFound />
							<Text variant="titleMedium" style={styles.deliveryNoteText}>
								No Delivery Notes found
							</Text>
						</View>
					</View>
				)}
				style={{
					gap: 4,
				}}
				data={data}
				renderItem={({ item, index }) => (
					<DeliveryNoteItem item={item} index={index} />
				)}
				keyExtractor={(item) => item.name}
			/>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: appColors.colors.background,

		// The Curve Styling
		borderTopLeftRadius: 25,
		borderTopRightRadius: 25,
		marginTop: -30, // Overlap the header by 30 units

		paddingHorizontal: 15,
		paddingTop: 20, // Pu
	},
	notFoundContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		paddingTop: "50%",
	},
	deliveryNoteText: {
		padding: 8,
		textAlign: "center",
	},
});
