import { AccountService } from "@/services";
import { useProfileStore } from "@/store/profile";
import { useUserStore } from "@/store/user";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";

export function useRetrieveVATAccount() {
	const { user } = useUserStore();
	const { profile } = useProfileStore();
	const { data } = useQuery({
		queryKey: [queryKeys.account.VAT_ACCOUNT, user?.email, profile?.customer],
		queryFn: async () => {
			const accountService = new AccountService({ docType: "Account" });
			const vatAccount = await accountService.extractAccountDetails({
				filter: [
					["Account", "root_type", "=", "Liability"],
					["Account", "parent_account", "LIKE", "%Duties and Taxes%"],
					["Account", "account_type", "=", "Tax"],
					["Account", "is_group", "=", 0],
					["Account", "name", "LIKE", "%VAT%"],
				],
				fields: ["name"],
			});
			return vatAccount;
		},
		enabled: !!user?.email && !!profile?.customer,
	});

	return { vatAccount: data };
}
