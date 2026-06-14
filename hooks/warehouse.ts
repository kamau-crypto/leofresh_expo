import { useSession } from "@/components";
import { Warehouse } from "@/services";
import { useProfileStore } from "@/store/profile";
import { useProjectStore } from "@/store/project";
import { useResultStore } from "@/store/result";
import {
	useWarehouseItemStore,
	useWarehousesStore,
	useWarehouseStore,
} from "@/store/warehouse";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { queryKeys } from "./queryKeys";

export function useGetWarehouse() {
	const updateWarehouse = useWarehouseStore((state) => state.updateWarehouse);
	const { project } = useProjectStore();
	const { user } = useSession();
	const { limit } = useResultStore();

	const { data, error, refetch } = useQuery({
		queryKey: [queryKeys.warehouse.SINGLE, project?.customer],
		queryFn: async () => {
			const wh = new Warehouse({ docType: "Warehouse" });
			const warehouseResult = await wh.retrive_customer_warehouse({
				page_length: limit * 5,
				customer: project!.customer,
			});
			return warehouseResult;
		},
		enabled: !!project && !!user?.email,
		refetchOnWindowFocus: true,
		refetchOnMount: true,
	});

	if (error) {
		throw LeofreshError.notify({
			message: extractFrappeErrorMessage(error),
		});
	}

	useEffect(() => {
		if (data) {
			updateWarehouse(data);
		}
	}, [data]);
}

export function useGetWarehouses() {
	const updateWarehouses = useWarehousesStore(
		(state) => state.updateWarehouses
	);
	const { profile } = useProfileStore();
	const { limit } = useResultStore();

	const { data, error, refetch } = useQuery({
		queryKey: [queryKeys.warehouse.ALL],
		queryFn: async () => {
			const wh = new Warehouse({
				docType: "Warehouse",
			});
			const allWarehouses = await wh.retrieveWarehouses({
				page_length: limit,
			});
			return allWarehouses;
		},
		enabled: !!profile,
		refetchOnWindowFocus: true,
		refetchOnMount: true,
	});

	if (error) {
		throw LeofreshError.notify({
			message: extractFrappeErrorMessage(error),
		});
	}

	useEffect(() => {
		if (data) {
			updateWarehouses(data);
		}
	}, [data]);

	return { refetch, data };
}

export function useGetStockLevels() {
	const updateItems = useWarehouseItemStore((state) => state.updateItems);
	const { profile } = useProfileStore();

	const { data, error, refetch, isLoading } = useQuery({
		queryKey: [queryKeys.warehouse.STOCK_LEVELS, profile?.warehouse_name],
		queryFn: async () => {
			const wh = new Warehouse({
				docType: "Bin",
			});
			const allItems = await wh.retrieveStockQuantities({
				warehouse: profile!.warehouse_name,
			});
			return allItems;
		},
		enabled: !!profile,
		refetchOnMount: true,
	});

	if (error) {
		throw LeofreshError.notify({
			message: extractFrappeErrorMessage(error),
		});
	}

	useEffect(() => {
		if (data) {
			updateItems(data);
		}
	}, [data]);

	return { refetch, isLoading };
}
