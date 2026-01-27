import type { ICookieOptions } from "./cookies.types";

const escapeRegExp = (text: string): string =>
  text.replace(/([.$?*|{}()[\]\\/+^])/g, "\\$1");

const formatCookieOptions = (options: ICookieOptions): string => {
  const formattedOptions = [];
  for (const [key, value] of Object.entries(options)) {
    if (value === true) {
      formattedOptions.push(key);
    } else {
      formattedOptions.push(`${key}=${value}`);
    }
  }
  return formattedOptions.join("; ");
};

export const getCookie = (name: string): string | undefined => {
  const matchPattern = new RegExp(`(?:^|; )${escapeRegExp(name)}=([^;]*)`);
  const matches = document.cookie.match(matchPattern);
  return matches ? decodeURIComponent(matches[1]) : undefined;
};

export const setCookie = (
  name: string,
  value: string,
  options: ICookieOptions = {},
): void => {
  const newOptions: ICookieOptions = {
    path: "/",
    ...options,
  };
  if (newOptions.expires instanceof Date) {
    newOptions.expires = newOptions.expires.toUTCString();
  }
  const optionsString = formatCookieOptions(newOptions);
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ${optionsString}`;
};

export const deleteCookie = (name: string): void => {
  setCookie(name, "", { "max-age": -1 });
};
