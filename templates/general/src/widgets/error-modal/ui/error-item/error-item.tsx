import { FC } from "react";
import { twMerge } from "tailwind-merge";
import { Typography } from "@/shared/ui";
import { IErrorItemProps } from "./error-item.types";

export const ErrorItem: FC<IErrorItemProps> = ({
  title,
  message,
  isFloat = false,
}) => {
  const insertBreaks = (text: string | number): string => {
    if (typeof text !== "string") return String(text);
    return text.replaceAll("/", "/<wbr>");
  };

  const containerClass = isFloat
    ? "block w-full"
    : "flex flex-row items-start gap-1.5";

  const titleClass = twMerge(
    "text-error",
    "flex-shrink-0",
    isFloat ? "float-left mr-1.5" : "",
    "text-sm large-desktop:text-lg",
  );

  const messageClass = twMerge(
    "text-error",
    isFloat ? "block break-words overflow-wrap break-word" : "flex-shrink-0",
    "text-sm large-desktop:text-base",
  );

  return (
    <p className={containerClass}>
      <Typography className={titleClass}>{title}</Typography>

      {isFloat ? (
        <div
          className={messageClass}
          dangerouslySetInnerHTML={{ __html: insertBreaks(message) }}
        />
      ) : (
        <Typography className={messageClass}>{message}</Typography>
      )}
    </p>
  );
};
