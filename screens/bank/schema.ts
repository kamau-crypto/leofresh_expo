import { CreateJournalEntry } from "@/constants";
import { z, ZodType } from "zod";

export interface CreateBankingRecord extends CreateJournalEntry {
	amount: number;
	cheque_no: string;
	cheque_date: string;
}

export const create_banking_entry: ZodType<CreateBankingRecord> = z.object({
	voucher_type: z.string().min(1, "Voucher type is required"),
	posting_date: z.string().min(1, "Posting date is required"),
	company: z.string().min(1, "Company is required"),
	cheque_no: z.string().min(1, "Bank slip number or MPESA code is required"),
	cheque_date: z.string().min(1, "Cheque date is required"),
	accounts: z
		.array(
			z.object({
				account: z.string().optional(),
				cost_center: z.string().optional(),
				project: z.string().optional(),
				debit_in_account_currency: z.coerce
					.number({
						error: "Debit amount is required",
					})
					.min(0, "Amount cannot be negative")
					.optional(),
				credit_in_account_currency: z.coerce
					.number({
						error: "Credit amount is required",
					})
					.min(0, "Amount cannot be negative")
					.optional(),
			})
		)
		.min(2, "At least two accounts are required"),
	user_remark: z.string().optional().default(""),
	multi_currency: z.number().default(0),
	receipt_no: z.string().optional().default(""),
	amount: z.coerce
		.number({
			error: "Amount is required",
		})
		.min(1, "Amount must be greater than zero"),
});
