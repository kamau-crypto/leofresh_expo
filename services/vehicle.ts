import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { AxiosInstance, AxiosResponse } from "axios";
import { FrappeInstance } from "./frappe";

export class VehicleListService extends FrappeInstance {
	private docType: string;
	private vehicleInstance: AxiosInstance;
	constructor({ docType }: { docType: string }) {
		super();
		this.docType = docType;
		this.vehicleInstance = this.getFrappeClient();
	}

	async listVehicles() {
		try {
			const response: AxiosResponse<{
				data: { license_plate: string; make: string }[];
			}> = await this.vehicleInstance.get(`${this.docType}`, {
				params: {
					fields: JSON.stringify(["license_plate", "make"]),
					limit_page_length: 100,
				},
			});
			return response.data.data;
		} catch (error) {
			throw LeofreshError.notify({
				message: extractFrappeErrorMessage(error),
			});
		}
	}
}
