import { DeliveryNoteList, GetDeliveryNoteDetails } from "@/constants";
import { LeofreshError } from "@/utils/customError";
import { extractFrappeErrorMessage } from "@/utils/error_handler";
import { AxiosInstance, AxiosResponse } from "axios";
import { format } from "date-fns";
import { FrappeInstance } from "./frappe";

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
			console.log("Submitted Delivery Note:", submitDeliverNote.data);
			return submitDeliverNote.data;
		} catch (error) {
			throw LeofreshError.notify({ message: extractFrappeErrorMessage(error) });
		}
	}
}
