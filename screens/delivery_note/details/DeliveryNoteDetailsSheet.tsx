import { useGetDeliveryNote } from "@/hooks/delivery.note";
import { useMemo } from "react";
import { ActivityIndicator, Text } from "react-native-paper";
import { DeliveryNoteContents } from "./DeliveryNoteContents";
//
export function DeliveryNoteDetailsSheet({ name }: { name: string }) {
	const { data, isLoading } = useGetDeliveryNote({ name });

	const memoizedData = useMemo(() => data, [data]);
	if (isLoading) {
		return <ActivityIndicator size={"small"} />;
	}
	if (!memoizedData) {
		// Add a better looking component here
		return <Text>Delivery Note Not Found</Text>;
	}
	return <DeliveryNoteContents delivery_data={memoizedData} />;
}
