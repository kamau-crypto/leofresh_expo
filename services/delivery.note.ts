import { DeliveryNoteList, GetDeliveryNoteDetails } from "@/constants";
import { appConfig } from "@/utils/config";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import axios, { AxiosInstance, AxiosResponse } from "axios";
import { format } from "date-fns";
import { getItem } from "expo-secure-store";
import { FrappeInstance } from "./frappe";

type DeliveryNoteFromMaterialRequest = {
	name: string;
	posting_date: string;
	customer: string;
	status: string;
	grand_total: number;
};
export class DeliveryNoteService extends FrappeInstance {
	private docType: string;
	private deliveryNoteInstance: AxiosInstance;

	constructor({ docType }: { docType: string }) {
		super();
		this.docType = docType;
		this.deliveryNoteInstance = this.getFrappeClient();
	}

	async listDeliveryNotes({
		params,
	}: {
		params: {
			limit_page_length: number;
			limit_start: number;
			fields: string[];
			filters?: (string | number)[][];
		};
	}) {
		try {
			const response: AxiosResponse<{ data: DeliveryNoteList[] }> =
				await this.deliveryNoteInstance.get(`${this.docType}`, {
					params: {
						limit_page_length: params.limit_page_length,
						limit_start: params.limit_start,
						fields: JSON.stringify(params.fields),
						filters: JSON.stringify(params.filters),
						order_by: "creation desc",
					},
				});
			return response.data.data;
		} catch (error) {
			throw LeofreshError.notify({
				message: extractFrappeErrorMessage(error),
			});
		}
	}

	async getDeliverNote({ name }: { name: string }) {
		try {
			const response: AxiosResponse<{ data: GetDeliveryNoteDetails }> =
				await this.deliveryNoteInstance.get(`${this.docType}/${name}`);
			return response.data.data;
		} catch (error) {
			throw LeofreshError.notify({ message: extractFrappeErrorMessage(error) });
		}
	}

	async markAsDelivered({
		name,
		driver_name,
		vehicle_no,
		signature,
	}: {
		name: string;
		driver_name: string;
		vehicle_no: string;
		signature: string;
	}) {
		try {
			const getDeliveryNote = await this.getDeliverNote({ name });

			const { modified_by, posting_date, posting_time, ...rest } =
				getDeliveryNote;
			const currentTime = new Date();
			const deliveryPostDate = format(currentTime, "yyyy-MM-dd");
			const deliveryNotePostTime = format(currentTime, "HH:mm:ss");

			const updateData = {
				...rest,
				posting_date: deliveryPostDate,
				posting_time: deliveryNotePostTime,
				driver_name: driver_name,
				vehicle_no: vehicle_no,
				delivery_signature: signature,
			};

			const updatedDeliveryNote: AxiosResponse<{
				data: GetDeliveryNoteDetails;
			}> = await this.deliveryNoteInstance.put(`${this.docType}/${name}`, {
				...updateData,
			});

			const submitDeliverNote: AxiosResponse<GetDeliveryNoteDetails> =
				await this.frappeSubmit({ doc: updatedDeliveryNote.data.data });
			return submitDeliverNote.data;
		} catch (error) {
			throw LeofreshError.notify({ message: extractFrappeErrorMessage(error) });
		}
	}

	async deliveryNoteLinkedMaterialRequest({ name }: { name: string }) {
		try {
			const response: AxiosResponse<{
				message: { data: DeliveryNoteFromMaterialRequest[] };
			}> = await axios.post(
				appConfig.MATERIAL_REQUEST_DELIVERY_NOTES,
				{
					material_request: name,
					limit: 20,
				},
				{
					headers: {
						"Content-Type": "application/json",
						Authorization: `token ${getItem("auth_token")}`,
					},
				}
			);
			return response.data.message.data;
		} catch (error) {
			throw LeofreshError.notify({
				message: extractFrappeErrorMessage(error),
			});
		}
	}
}
