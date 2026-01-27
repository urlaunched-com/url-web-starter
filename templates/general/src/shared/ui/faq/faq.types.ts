import { ComponentPropsWithoutRef, ReactNode } from "react";

export interface IFaqItem {
  question: ReactNode | string;
  answer: ReactNode | string;
}

export interface IFaqProps extends ComponentPropsWithoutRef<"details"> {
  items?: IFaqItem[];
}
