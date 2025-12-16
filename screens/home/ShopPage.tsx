import { useLatestMeterReading } from "@/hooks/meter";
import { useGetPurchaseProducts, useGetSalesProducts } from "@/hooks/products";
import { useGetCustomerTank, useGetCustomerTankDetails } from "@/hooks/tanks";
import { useGetStockLevels, useGetWarehouses } from "@/hooks/warehouse";

import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ShopDetails } from "./ShopDetails";
import { StockLevels } from "./StockLevels";
import { Tanks } from "./Tanks";

export function ShopPage() {
	const insets = useSafeAreaInsets();
	const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
	const { refetch: refetchTanks } = useGetCustomerTank();
	const { refetch: refetchSales } = useGetSalesProducts();
	const { refetch: refetchProducts } = useGetPurchaseProducts();
	useGetWarehouses();
	useGetCustomerTankDetails();
	const { refetch: refetchStockLevels } = useGetStockLevels();
	const { refetch: refetchMeterReadings } = useLatestMeterReading();

	const handleFreshRecords = useCallback(() => {
		setIsRefreshing(true);
		refetchTanks();
		refetchSales();
		refetchProducts();
		refetchMeterReadings();
		refetchStockLevels();
		setIsRefreshing(false);
	}, []);

	useFocusEffect(
		useCallback(() => {
			handleFreshRecords();
			return () => {};
		}, [])
	);

	return (
		<ScrollView
			contentContainerStyle={{
				paddingTop: 10,
				paddingBottom: insets.bottom + 10,
				...styles.container,
			}}
			refreshControl={
				<RefreshControl
					refreshing={isRefreshing}
					onRefresh={handleFreshRecords}
				/>
			}
		>
			<ShopDetails />
			<Tanks />
			<StockLevels />
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		width: "100%",
		alignItems: "center",
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		rowGap: 20,
	},
});
