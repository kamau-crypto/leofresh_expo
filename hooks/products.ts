import { ItemPrice } from "@/services/item.price";
import {
	useProductsToPurchaseStore,
	useProductsToSellStore,
} from "@/store/products";
import { useProfileStore } from "@/store/profile";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { queryKeys } from "./queryKeys";
// export function
export function useGetSalesProducts() {
	const { profile } = useProfileStore();
	const { setItems } = useProductsToSellStore();

	const { data, error, refetch, isLoading } = useQuery({
		queryKey: [queryKeys.products.SALES, profile?.warehouse_name],
		queryFn: async () => {
			const products = new ItemPrice({ docType: "Item" });
			const sellableItems = await products.retrieveSellingItemPrices();
			return sellableItems;
		},
		enabled: !!profile,
		refetchOnMount: true,
	});

	// const products = new ItemPrice({ docType: "Item" });

	// const [fetchTrigger, setFetchTrigger] = useState(0);
	// const refetch = useCallback(() => {
	// 	setIsLoading(true);
	// 	setFetchTrigger((prevTrigger) => prevTrigger + 1);
	// }, []);

	// useEffect(() => {
	// 	const retrieveSellableItems = async () => {
	// 		try {
	// 			const response: SalesItems[] =
	// 				await products.retrieveSellingItemPrices();
	// 			const itemsToPurchase = response.filter(
	// 				(iT) => iT.item_group === ItemGroup.Products || "Leofresh Products"
	// 			);
	// 			if (response) {
	// 				setItems(itemsToPurchase);
	// 				setIsLoading(false);
	// 			}
	// 		} catch (error) {
	// 			// Error already handled by service layer
	// 			setIsLoading(false);
	// 		}
	// 	};
	// 	retrieveSellableItems();
	// }, [fetchTrigger]);

	useEffect(() => {
		if (data) {
			setItems(data);
		}
	}, [data]);
	return { refetch, isLoading };
}
export function useGetPurchaseProducts() {
	// const [isFetching, setIsFetching] = useState<boolean>(true);
	const { setItems } = useProductsToPurchaseStore();
	const { profile } = useProfileStore();

	const { data, error, refetch, isLoading } = useQuery({
		queryKey: [queryKeys.products.PURCHASE, profile?.warehouse_name],
		queryFn: async () => {
			const products = new ItemPrice({ docType: "Item" });
			const sellableItems = await products.retrieveBuyingItemPrices();
			return sellableItems;
		},
		enabled: !!profile,
		refetchOnMount: true,
	});

	if (error) {
		throw new LeofreshError({
			message: extractFrappeErrorMessage(error),
		});
	}

	useEffect(() => {
		if (data) {
			setItems(data);
		}
	}, [data]);

	// const [fetchTrigger, setFetchTrigger] = useState(0);

	// const refetch = useCallback(() => {
	// 	setIsFetching(true);
	// 	setFetchTrigger((prevTrigger) => prevTrigger + 1);
	// }, []);

	// useEffect(() => {
	// 	setIsFetching((prev) => !prev);
	// 	const retrieveItemsToPurchase = async () => {
	// 		try {
	// 			const response = await products.retrieveBuyingItemPrices();
	// 			const sellableItems = response.filter(
	// 				(iT) => iT.item_group === ItemGroup.Products
	// 			);
	// 			if (response) {
	// 				setItems(sellableItems);
	// 				setIsFetching(false);
	// 			}
	// 		} catch (error) {
	// 			// Error already handled by service layer
	// 			setIsFetching(false);
	// 		}
	// 	};
	// 	retrieveItemsToPurchase();
	// }, [fetchTrigger]);

	return { refetch, isLoading };
}
