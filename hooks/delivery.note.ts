import { useSnackbar } from "@/components";
import { DeliveryNoteService } from "@/services";
import { useUserStore } from "@/store/user";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export function useListDeliverNotes({ filters }: { filters?: string[][] }) {
	const { user } = useUserStore();

	const { data, isLoading, error, refetch, isRefetching } = useQuery({
		queryKey: [queryKeys.deliveryNotes.ALL, user?.email],
		queryFn: async () => {
			const deliveryNoteService = new DeliveryNoteService({
				docType: "Delivery Note",
			});
			return await deliveryNoteService.listDeliveryNotes({
				params: {
					fields: [
						"name",
						"driver",
						"posting_date",
						"status",
						"customer",
						"cost_center",
						"docstatus",
						"total_qty",
						"net_total",
						"set_warehouse",
						"modified",
						"delivery_signature",
					],
					filters: filters,
					limit_start: 0,
					limit_page_length: 100,
				},
			});
		},
		enabled: !!user?.email || !!user?.full_name,
	});

	return {
		data,
		isLoading,
		refetch,
		isRefetching,
	};
}

export function useGetDeliveryNote({ name }: { name: string }) {
	const { user } = useUserStore();

	const { data, isLoading, error, refetch, isRefetching } = useQuery({
		queryKey: [queryKeys.deliveryNotes.DETAILS, name, user?.email],
		queryFn: async () => {
			const deliveryNoteService = new DeliveryNoteService({
				docType: "Delivery Note",
			});
			return await deliveryNoteService.getDeliverNote({ name });
		},
		enabled: !!user?.email || !!user?.full_name,
	});

	return {
		data,
		isLoading,
		refetch,
		isRefetching,
	};
}

export function useUpdateDeliveryNote() {
	const { user } = useUserStore();
	const { show: showSnackbar } = useSnackbar();
	const queryClient = useQueryClient();

	const {
		data,
		mutateAsync: markasDelivered,
		isPending,
	} = useMutation({
		mutationFn: async ({
			name,
			driver_name,
			vehicle_no,
			delivery_signature,
		}: {
			name: string;
			driver_name: string;
			vehicle_no: string;
			delivery_signature: string;
		}) => {
			const deliveryNoteService = new DeliveryNoteService({
				docType: "Delivery Note",
			});
			return await deliveryNoteService.markAsDelivered({
				name,
				driver_name,
				vehicle_no,
				signature: delivery_signature,
			});
		},
		onSuccess: async (data) => {
			(queryClient.invalidateQueries({
				queryKey: [queryKeys.deliveryNotes.ALL, user?.email],
			}),
				await showSnackbar({
					message: `Delivery Note ${data.name} Marked as Delivered`,
				}));
		},
		onError: async (error) => {
			queryClient.invalidateQueries({
				queryKey: [queryKeys.deliveryNotes.ALL, user?.email],
			});
			await showSnackbar({
				message: extractFrappeErrorMessage(error),
			});
		},
		retry: false,
	});

	return {
		markasDelivered,
		data,
		isPending,
	};
}
