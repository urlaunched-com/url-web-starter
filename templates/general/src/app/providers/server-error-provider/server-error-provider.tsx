"use client";

import { FC, PropsWithChildren } from "react";
import { ErrorModal } from "@/widgets/error-modal";
import { useParsedErrorStore } from "@/shared/model";

const ServerErrorProvider: FC<PropsWithChildren> = () => {
  const { parsedError } = useParsedErrorStore();

  return parsedError ? (
    <ErrorModal isOpenModal={!!parsedError} {...parsedError} />
  ) : null;
};

export default ServerErrorProvider;
