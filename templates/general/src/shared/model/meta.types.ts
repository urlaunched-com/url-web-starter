import { Locale } from "next-intl";
import { PropsWithChildren } from "react";

export interface Params {
  locale: Locale;
}

export interface IMetaResponse {
  page: number;
  per_page: number;
  total_pages: number;
}

export interface IMetaRequest {
  page: number;
  per_page?: number;
}

export interface ILocaleParams {
  locale: string;
}

export interface IMetaParams {
  params: Promise<ILocaleParams>;
}

export interface ILayoutProps extends PropsWithChildren<IMetaParams> {}
export interface IRootLayoutProps extends PropsWithChildren<any> {}
