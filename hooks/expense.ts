import { Expense } from "@/services/expense";
import { useProfileStore } from "@/store/profile";
import { useResultStore } from "@/store/result";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export function useRetrieveExpenseAccounts() {
	const { profile } = useProfileStore();
	const { limit } = useResultStore();

	const { data, error, refetch, isLoading } = useQuery({
		queryKey: [queryKeys.expense.ACCOUNTS],
		queryFn: async () => {
			const exaccounts = new Expense({
				docType: "Account",
			});
			return await exaccounts.retrieveExpenseAccounts({
				page_length: limit * 2,
			});
		},
		enabled: !!profile,
		refetchOnMount: true,
	});

	if (error) {
		throw new LeofreshError({
			message: extractFrappeErrorMessage(error),
		});
	}

	return { refetch, expenses: data, isLoading };
}

export function useListExpenses() {
	const { profile } = useProfileStore();
	const { limit } = useResultStore();

	const { data, error, refetch, isLoading, isRefetching } = useQuery({
		queryKey: [queryKeys.expense.ALL, profile],
		queryFn: async () => {
			const expenses = new Expense({
				docType: "Journal Entry",
			});
			return await expenses.retrieveExpenses({
				cost_center: profile!.cost_center,
				limit: limit!,
			});
		},
		enabled: !!profile,
		refetchOnMount: true,
	});

	if (error) {
		throw new LeofreshError({
			message: extractFrappeErrorMessage(error),
		});
	}

	return { refetch, expenses: data, isLoading, error, isRefetching };
}
