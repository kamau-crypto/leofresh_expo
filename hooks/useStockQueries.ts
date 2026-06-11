import {
	CreateStockMovementEntry,
	CreateStockReconciliation,
} from "@/constants";
import { StockReconciliation } from "@/services/stock.reconciliation";
import { StockTransfer } from "@/services/stock.transfer";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { mutationKeys, queryKeys } from "./queryKeys";

/**
 * Hook to create a stock transfer (movement)
 * Automatically invalidates related queries on success
 */
export function useCreateStockTransfer() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationKey: [mutationKeys.stock.CREATE_TRANSFER],
		mutationFn: async (data: CreateStockMovementEntry) => {
			const stockTransfer = new StockTransfer({ docType: "Stock Entry" });
			return await stockTransfer.transferStock({ data });
		},
		onSuccess: () => {
			// Invalidate stock movement queries
			queryClient.invalidateQueries({
				queryKey: [queryKeys.stock.MOVEMENTS],
			});

			// Invalidate all stock queries
			queryClient.invalidateQueries({
				queryKey: [queryKeys.stock.ALL],
			});
		},
	});
}

/**
 * Hook to create a stock reconciliation
 * Automatically invalidates related queries on success
 */
export function useCreateStockReconciliation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationKey: [mutationKeys.stock.CREATE_RECONCILIATION],
		mutationFn: async (data: CreateStockReconciliation) => {
			const stockReconciliation = new StockReconciliation({
				docType: "Stock Reconciliation",
			});
			return await stockReconciliation.submit_stock_reconciliation({ data });
		},
		onSuccess: () => {
			// Invalidate stock reconciliation queries
			queryClient.invalidateQueries({
				queryKey: [queryKeys.stock.RECONCILIATION],
			});

			// Invalidate all stock queries
			queryClient.invalidateQueries({
				queryKey: [queryKeys.stock.ALL],
			});
		},
	});
}
