import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { AxiosInstance, AxiosResponse } from "axios";
import { FrappeInstance } from "./frappe";

export class AccountService extends FrappeInstance {
	private docType: string;
	private accountInstance: AxiosInstance;
	constructor({ docType }: { docType: string }) {
		super();
		this.docType = docType;
		this.accountInstance = this.getFrappeClient();
	}

	async extractAccountDetails({
		filter,
		fields,
	}: {
		filter: (string | number)[][];
		fields: string[];
	}) {
		try {
			const accountDetails: AxiosResponse<{ data: { name: string }[] }> =
				await this.accountInstance.get(this.docType, {
					params: {
						filters: JSON.stringify(filter),
						fields: JSON.stringify(fields),
					},
				});

			return accountDetails.data.data;
		} catch (error) {
			LeofreshError.notify({
				message: extractFrappeErrorMessage(error),
			});
		}
	}
}
