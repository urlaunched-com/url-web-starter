"use client";

import { initAnalytics } from "./init-analytics";

const createEventLogger = <T = Record<string, any>>(
  eventName: string,
  defaultParams: T = {} as T,
) => {
  return async (params: T = {} as T) => {
    const finalParams = { ...defaultParams, ...params } as Record<string, any>;

    await initAnalytics();

    const { firebaseAnalyticsInstance, amplitudeAnalyticsInstance } =
      await import("./init-analytics");

    if (firebaseAnalyticsInstance) {
      const { logEvent } = await import("firebase/analytics");
      logEvent(firebaseAnalyticsInstance, eventName, finalParams);
    }

    if (amplitudeAnalyticsInstance) {
      amplitudeAnalyticsInstance.track(eventName, finalParams);
    }
  };
};

export const ANALYTICS = {};
