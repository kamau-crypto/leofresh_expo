import { Supplier } from "@/services";
import { useResultStore } from "@/store/result";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export function useGetSuppliers() {
	const { limit } = useResultStore();

	const {
		data: allSuppliers,
		error,
		refetch,
		isLoading,
	} = useQuery({
		queryKey: [queryKeys.suppliers.ALL],
		queryFn: async () => {
			const supplier = new Supplier({ docType: "Supplier" });
			const suppliers = await supplier.getAllSuppliers({ limit });
			return suppliers;
		},
		enabled: !!limit,
		refetchOnMount: true,
	});

	if (error) {
		throw LeofreshError.notify({
			message: extractFrappeErrorMessage(error),
		});
	}

	return { suppliers: allSuppliers };
}
