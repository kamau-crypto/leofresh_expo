import { ReadMeterReading } from "@/constants";
import { create } from "zustand";

type MeterReadingStore = {
	mreading: ReadMeterReading | undefined;
	setMReading: (reading: ReadMeterReading | undefined) => void;
};

export const useMeterReadingStore = create<MeterReadingStore>((set) => ({
	mreading: undefined,
	setMReading: (rdng: ReadMeterReading | undefined) =>
		set(() => ({
			mreading: rdng,
		})),
}));
