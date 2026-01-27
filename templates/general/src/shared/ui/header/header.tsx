import { FC } from "react";

import { Container, Icon, Typography } from "@/shared/ui";
import { useTranslations } from "next-intl";
import {
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  Bars3Icon,
} from "@heroicons/react/24/solid";

interface IHeaderProps {
  customTitel?: string;
  isSearch?: boolean;
}

const Header: FC<IHeaderProps> = ({ customTitel, isSearch = false }) => {
  return <header className=""></header>;
};

export default Header;
