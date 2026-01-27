import { FC } from "react";

import { twMergeCustom } from "./tw-merge";
import { E_Typography_Variant, ITypographyProps } from "./typography.types";

const Typography: FC<ITypographyProps> = ({
  Tag = "p",
  variant = E_Typography_Variant.B1,
  children,
  className,
}) => {
  const textClasses = {
    [E_Typography_Variant.H1]:
      "text-mobile-h1 tablet:text-tablet-h1 desktop:text-desktop-h1",
    [E_Typography_Variant.H2]:
      "text-mobile-h2 tablet:text-tablet-h2 desktop:text-desktop-h2",
    [E_Typography_Variant.H3]:
      "text-mobile-h3 tablet:text-tablet-h3 desktop:text-desktop-h3",
    [E_Typography_Variant.H4]:
      "text-mobile-h4 tablet:text-tablet-h4 desktop:text-desktop-h4",
    [E_Typography_Variant.H5]:
      "text-mobile-h5 tablet:text-tablet-h5 desktop:text-desktop-h5",
    [E_Typography_Variant.B1]:
      "text-mobile-b1 tablet:text-tablet-b1 desktop:text-desktop-b1",
    [E_Typography_Variant.B2]:
      "text-mobile-b2 tablet:text-tablet-b2 desktop:text-desktop-b2",
    [E_Typography_Variant.C1]:
      "text-mobile-c1 tablet:text-tablet-c1 desktop:text-desktop-c1",
    [E_Typography_Variant.S1]:
      "text-mobile-s1 tablet:text-tablet-s1 desktop:text-desktop-s1",
    [E_Typography_Variant.S2]:
      "text-mobile-s2 tablet:text-tablet-s2 desktop:text-desktop-s2",
  };

  return (
    <Tag className={twMergeCustom(textClasses[variant], className)}>
      {children}
    </Tag>
  );
};

export default Typography;
