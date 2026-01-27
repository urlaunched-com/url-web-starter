import type { LinkProps } from "next/link";
import { ButtonHTMLAttributes, HTMLAttributeAnchorTarget } from "react";
import { E_Typography_Variant } from "@/shared/ui";

export enum E_BUTTON_VARIANT {
  PRIMARY = "primary",
  SECONDARY = "secondary",
}

interface IBaseButtonProps {
  textVariant?: E_Typography_Variant;
  textClassName?: string;
  variant?: E_BUTTON_VARIANT;
  text: string;
  className?: string;
  disabled?: boolean;
}

interface IButtonAsButton
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    IBaseButtonProps {
  href?: never;
  target?: never;
  isExternalLink?: never;
}

export type IButtonProps = IButtonAsButton;
