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

	// const [allSuppliers, setAllSuppliers] = useState<TypedSupplier[]>([]);
	// useEffect(() => {
	// 	const retrieveSuppliers = async () => {
	// 		if (suppliers) {
	// 			setAllSuppliers(suppliers);
	// 		}
	// 	};
	// 	retrieveSuppliers();
	// }, [limit]);

	if (error) {
		throw new LeofreshError({
			message: extractFrappeErrorMessage(error),
		});
	}

	return { suppliers: allSuppliers };
}
