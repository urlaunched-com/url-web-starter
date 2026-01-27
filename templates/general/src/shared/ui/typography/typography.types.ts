import { PropsWithChildren } from "react";

export enum E_Typography_Variant {
  H1 = "h1",
  H2 = "h2",
  H3 = "h3",
  H4 = "h4",
  H5 = "h5",
  S1 = "s1",
  B1 = "b1",
  B2 = "b2",
  C1 = "c1",
  S2 = "s2",
}

type TextTags =
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "span"
  | "strong"
  | "em"
  | "small"
  | "s"
  | "cite"
  | "q"
  | "dfn"
  | "abbr"
  | "time"
  | "code"
  | "var"
  | "samp"
  | "kbd"
  | "sub"
  | "sup"
  | "i"
  | "b"
  | "u"
  | "mark"
  | "ruby"
  | "rt"
  | "rp"
  | "bdi"
  | "bdo"
  | "summary"
  | "wbr";

export interface ITypographyProps extends PropsWithChildren {
  variant?: E_Typography_Variant;
  className?: string;
  Tag?: TextTags;
}
