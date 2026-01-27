import { useTranslations } from "next-intl";
import { FC } from "react";
import { Container, Typography } from "@/shared/ui";

const NotFound: FC = () => {
  const t = useTranslations("home");
  return (
    <Container>
      <Typography>{t("title")}</Typography>
    </Container>
  );
};

export default NotFound;
