import { ComponentProps, FC, SVGProps } from "react";
import { IconName } from "@/shared/model";

export type SVGIcon = SVGProps<SVGSVGElement>;

export type SVGComponent = FC<SVGIcon>;

export interface IIconProps {
  name: IconName;
  folder?: string;
  onClick?: () => void;
  svgClass?: string;
  className?: string;
  Tag?: "div" | "span" | "button";
}
