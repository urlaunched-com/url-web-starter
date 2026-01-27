import { IAxiosError, IApiError } from "../parse-error";

const generateErrorArray = (errors: unknown[]): string[] => {
  return errors.map((error) => {
    if (typeof error === "string") return error;
    // eslint-disable-next-line no-use-before-define
    if (Array.isArray(error)) return arrayToString(error);
    if (typeof error === "object" && error !== null)
      return Object.keys(error)
        .map((key) => `${key}: ${(error as Record<string, string>)[key]}`)
        .join(", ");
    return "Unknown error";
  });
};

const arrayToString = (errors: unknown[]): string => {
  return !Array.isArray(errors)
    ? arrayToString(Object.keys(errors))
    : generateErrorArray(errors).join(", ");
};

const extractErrorsRecursively = (errors: any, parentKey = ""): string[] => {
  const result: string[] = [];

  Object.keys(errors).forEach((key) => {
    const value = errors[key];
    const fullKey = parentKey ? `${parentKey}.${key}` : key;

    if (typeof value === "string") {
      result.push(value);
    } else if (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value)
    ) {
      result.push(...extractErrorsRecursively(value, fullKey));
    } else if (Array.isArray(value)) {
      result.push(arrayToString(value));
    }
  });

  return result;
};

const errorsToString = (errors: unknown, isFromAxios?: boolean): string => {
  if (errors instanceof Error) {
    return errors.message;
  }

  if (Array.isArray(errors)) {
    return arrayToString(errors);
  }

  if (typeof errors === "string") {
    return errors;
  }

  if (typeof errors === "object" && (errors as { message: string }).message) {
    return (errors as { message: string }).message;
  }

  if (typeof errors === "object" && (errors as { error: string }).error) {
    return (errors as { error: string }).error;
  }

  if (typeof errors === "object" && isFromAxios) {
    return extractErrorsRecursively((errors as IAxiosError).errors).join(", ");
  }

  const apiError = errors as IApiError;
  if (!apiError?.data) {
    return "Unknown error";
  }

  const { data } = apiError;

  if (typeof data === "string") {
    return data;
  }

  if (typeof data !== "object" || data === null || !("errors" in data)) {
    return "Unknown error";
  }

  const { errors: errorData } = data;

  if (Array.isArray(errorData)) {
    return arrayToString(errorData);
  }

  if (errorData && typeof errorData === "object" && !Array.isArray(errorData)) {
    const errorsRecord = errorData as Record<string, string[]>;
    return Object.keys(errorsRecord)
      .map((key) => {
        const errorValue = errorsRecord[key];
        return `${key}: ${Array.isArray(errorValue) ? arrayToString(errorValue) : String(errorValue)}`;
      })
      .join(", ");
  }

  return "Unknown error";
};

export default errorsToString;
