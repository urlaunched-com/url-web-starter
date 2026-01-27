import { IParsedErrorData } from "@/shared/api";

export interface IError {
  data?: {
    errors?: Record<string, string[]>;
  };
}

export interface IErrorModalProps extends IParsedErrorData {
  isOpenModal: boolean;
}
