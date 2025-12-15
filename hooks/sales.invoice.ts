import { SalesInvoice } from "@/services";
import { useProfileStore } from "@/store/profile";
import { useResultStore } from "@/store/result";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export function useListSalesInvoices() {
	const { profile } = useProfileStore();
	const { limit } = useResultStore();

	const { data, isLoading, refetch, error, isRefetching } = useQuery({
		queryKey: [queryKeys.salesInvoice.ALL],
		queryFn: async () => {
			const salesInvoice = new SalesInvoice({
				docType: "Sales Invoice",
			});
			return salesInvoice.retrieveSalesInvoices({
				page_length: limit,
				project: profile!.project,
			});
		},
		enabled: !!profile,
		refetchOnMount: true,
	});

	if (error) {
		throw LeofreshError.notify({
			message:
				"Sales Invoices not retrieved " + extractFrappeErrorMessage(error),
		});
	}

	return {
		salesInvoices: data,
		isLoading,
		isRefetching,
		refetch,
	};
}

export function useGetSalesInvoice({ inv_name }: { inv_name: string }) {
	const { profile } = useProfileStore();

	const { data, isLoading, error } = useQuery({
		queryKey: [queryKeys.salesInvoice.DETAILS, inv_name, profile],
		queryFn: async () => {
			const salesInvoice = new SalesInvoice({
				docType: "Sales Invoice",
			});
			return salesInvoice.retrieveSalesInvoice({
				name: inv_name,
			});
		},
		enabled: !!profile,
	});

	if (error) {
		throw LeofreshError.notify({
			message:
				"Sales Invoice not retrieved " + extractFrappeErrorMessage(error),
		});
	}

	return {
		salesInvoice: data,
		isLoading,
	};
}
