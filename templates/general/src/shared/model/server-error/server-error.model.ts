import { create } from "zustand";
import { IParsedErrorData } from "@/shared/api";

interface ParsedErrorStore {
  parsedError: IParsedErrorData | null;
  setParsedError: (error: IParsedErrorData | null) => void;
}

export const useParsedErrorStore = create<ParsedErrorStore>()((set) => ({
  parsedError: null,
  setParsedError: (error) => set({ parsedError: error }),
}));
