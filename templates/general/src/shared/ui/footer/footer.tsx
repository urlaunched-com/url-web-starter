import { FC } from "react";

import { useTranslations } from "next-intl";

const Footer: FC = () => {
  const t = useTranslations("footer");
  const tCommon = useTranslations("common");
  return <footer className=""></footer>;
};

export default Footer;
