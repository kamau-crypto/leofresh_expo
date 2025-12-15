import { z } from "zod";

export const deliveryNoteSchema = z.object({
	signature: z.string().min(1, "Signature cannot be empty"),
});
