import { ItemPrice } from "@/services/item.price";
import {
	useProductsToPurchaseStore,
	useProductsToSellStore,
} from "@/store/products";
import { useProfileStore } from "@/store/profile";
import { useUserStore } from "@/store/user";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { queryKeys } from "./queryKeys";
// export function
export function useGetSalesProducts() {
	const { user } = useUserStore();
	const { profile } = useProfileStore();
	const { setItems } = useProductsToSellStore();

	const { data, error, refetch, isLoading } = useQuery({
		queryKey: [queryKeys.products.SALES, profile?.warehouse_name],
		queryFn: async () => {
			const products = new ItemPrice({ docType: "Item" });
			const sellableItems = await products.retrieveSellingItemPrices();
			return sellableItems;
		},
		enabled: !!profile && !!user,
		refetchOnMount: true,
	});

	useEffect(() => {
		if (data) {
			setItems(data);
		}
	}, [data]);
	return { refetch, isLoading };
}
export function useGetPurchaseProducts() {
	const { setItems } = useProductsToPurchaseStore();
	const { profile } = useProfileStore();
	const { user } = useUserStore();

	const { data, error, refetch, isLoading } = useQuery({
		queryKey: [queryKeys.products.PURCHASE, profile?.warehouse_name],
		queryFn: async () => {
			const products = new ItemPrice({ docType: "Item" });
			const sellableItems = await products.retrieveBuyingItemPrices();
			return sellableItems;
		},
		enabled: !!profile && !!user,
		refetchOnMount: true,
	});

	if (error) {
		throw LeofreshError.notify({
			message: extractFrappeErrorMessage(error),
		});
	}

	useEffect(() => {
		if (data) {
			setItems(data);
		}
	}, [data]);

	return { refetch, isLoading };
}
