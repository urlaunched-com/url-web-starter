import { UAParser } from "ua-parser-js";

export const getSystemData = (userAgent: string) => {
  const parser = new UAParser(userAgent);
  const os = parser.getOS();
  const browser = parser.getBrowser();

  return {
    osName: os.name,
    osVersion: os.version,
    browserName: browser.name,
    browserVersion: browser.version,
  };
};
