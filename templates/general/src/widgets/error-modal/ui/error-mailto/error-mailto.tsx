import { useTranslations } from "next-intl";
import { useRef } from "react";
import { IS_WINDOW_DEFINED } from "@/shared/config";
import { getSystemData, mailtoSpaceBeak } from "@/shared/lib";
import { useParsedErrorStore } from "@/shared/model";

const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;

export const getLetterBody = (
  path: string,
  statusCode: string,
  requestMethod: string,
  message: string,
) => {
  if (!IS_WINDOW_DEFINED) return "";

  const { osName, osVersion, browserName, browserVersion } = getSystemData(
    navigator.userAgent,
  );

  return `${mailtoSpaceBeak(6)}
${path}
${mailtoSpaceBeak(1)}
${statusCode}
${mailtoSpaceBeak(1)}
${requestMethod}
${mailtoSpaceBeak(1)}
${message}
${mailtoSpaceBeak(2)}
${document.title}
${mailtoSpaceBeak(1)}
OS: ${osName}, v:${osVersion}
${mailtoSpaceBeak(1)}
Browser: ${browserName}, v:${browserVersion}`;
};

export const ErrorMailto = ({ title }: { title: string }) => {
  const mailtoRef = useRef<HTMLAnchorElement>(null);
  const t = useTranslations("globalError");
  const { parsedError: error } = useParsedErrorStore();

  const path = `${t("path")}: ${error?.path}`;
  const statusCode = `${t("statusCode")}: ${error?.statusCode}`;
  const requestMethod = `${t("requestMethod")}: ${error?.requestMethod}`;
  const message = `${t("errorMessage")}: ${error?.message}`;

  const handleMailToClick = () => {
    const bodyMessage = getLetterBody(path, statusCode, requestMethod, message);

    const mailtoHref = `mailto:${supportEmail}?subject=${t("errorOn")} ${document.title}&body=${bodyMessage}`;
    if (mailtoRef.current) {
      mailtoRef.current.href = mailtoHref;
    }

    setTimeout(() => {
      mailtoRef.current?.blur();
    }, 200);
  };

  return (
    <a
      ref={mailtoRef}
      title={title}
      href={`mailto:${supportEmail}`}
      onClick={handleMailToClick}
      className="text-primary hover:text-primary/70 active:text-primary-900 focus:text-primary-900 large-desktop:text-lg cursor-pointer text-sm transition-colors duration-200"
    >
      {title}
    </a>
  );
};
