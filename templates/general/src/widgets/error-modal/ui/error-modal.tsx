"use client";

import { useTranslations } from "next-intl";
import { FC } from "react";

import { useParsedErrorStore } from "@/shared/model";
import { Button, Icon, Modal, Typography } from "@/shared/ui";
import { ErrorItem } from "./error-item";
import { ErrorMailto } from "./error-mailto";
import { IErrorModalProps } from "./error-modal.types";

const ErrorModal: FC<IErrorModalProps> = ({
  isOpenModal,
  path,
  message,
  statusCode,
  requestMethod,
}) => {
  const t = useTranslations("globalError");
  const { setParsedError } = useParsedErrorStore();

  const handleClose = () => {
    setParsedError(null);
  };

  return (
    <Modal
      isOpen={isOpenModal}
      className="tablet:items-start tablet:absolute tablet:top-22.5 tablet:h-full flex w-full max-w-full items-center justify-center"
    >
      <div className="tablet:max-w-153 w-full max-w-86.25 rounded-2xl bg-white p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Typography className="text-error tablet:font-tablet-s1 large-desktop:font-desktop-s1">
              {t("error")}
            </Typography>
          </div>

          <Button
            title={t("close")}
            type="button"
            onClick={handleClose}
            className="relative -top-1 right-0 p-0"
          />
        </div>

        <div className="mt-3.5 flex flex-col gap-1.5 rounded-xl bg-red-50 p-4">
          <ErrorItem title={`${t("path")}:`} message={path} isFloat />
          <div className="tablet:flex-row tablet:gap-10.75 large-desktop:gap-6.5 flex flex-col gap-1.5">
            <ErrorItem
              title={`${t("statusCode")}:`}
              message={statusCode || ""}
            />
            <ErrorItem
              title={`${t("requestMethod")}:`}
              message={requestMethod || ""}
            />
          </div>
          <ErrorItem
            title={`${t("errorMessage")}:`}
            message={message}
            isFloat
          />
        </div>

        <Typography className="large-desktop:text-lg mt-3 tracking-wide text-neutral-700">
          {t.rich("errorCTA", {
            errorCTA: (chunks) => <ErrorMailto title={t("supportTeam")} />,
          })}
        </Typography>
      </div>
    </Modal>
  );
};

export default ErrorModal;
