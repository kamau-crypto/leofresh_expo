import { CreateJournalEntry } from "@/constants";
import { JournalEntry } from "@/services";
import { useProfileStore } from "@/store/profile";
import { useUserStore } from "@/store/user";
import { useMutation } from "@tanstack/react-query";
import { mutationKeys } from "./queryKeys";

export function useCreateJournalEntry() {
	const { user } = useUserStore();
	const { profile } = useProfileStore();

	const { data, mutateAsync: createJournalEntry } = useMutation({
		mutationKey: [
			mutationKeys.bank.CREATE_BANKING,
			user?.email,
			profile?.customer,
		],
		mutationFn: async ({ data }: { data: CreateJournalEntry }) => {
			const je = new JournalEntry({ docType: "Journal Entry" });
			const payment = await je.createAndSubmitJournalEntry({
				data,
				failureEv: "Banking of Cash Payments Failed",
			});
			return payment;
		},
	});

	return { createJournalEntry, data };
}
