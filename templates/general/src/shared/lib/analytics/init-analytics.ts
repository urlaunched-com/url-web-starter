import { BrowserClient } from "@amplitude/analytics-types";
import { Analytics } from "@firebase/analytics";
import { getFirebaseApp, IS_HAS_FIREBASE } from "@/shared/config";

let firebaseAnalyticsInstance: Analytics | null = null;
let amplitudeAnalyticsInstance: BrowserClient | null = null;

async function initFirebaseAnalytics() {
  if (!firebaseAnalyticsInstance && IS_HAS_FIREBASE) {
    const { isSupported, getAnalytics } = await import("@firebase/analytics");
    const supported = await isSupported();
    if (supported) {
      const firebaseApp = await getFirebaseApp();
      firebaseAnalyticsInstance = getAnalytics(firebaseApp);
    }
  }
  return firebaseAnalyticsInstance;
}

async function initAmplitudeAnalytics() {
  if (!amplitudeAnalyticsInstance) {
    const amplitude = await import("@amplitude/analytics-browser");
    const AMPLITUDE_KEY = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY || "";
    if (AMPLITUDE_KEY) {
      amplitudeAnalyticsInstance = amplitude.createInstance();
      amplitudeAnalyticsInstance.init(AMPLITUDE_KEY);
    }
  }
  return amplitudeAnalyticsInstance;
}

export const initAnalytics = async () => {
  await Promise.all([initFirebaseAnalytics(), initAmplitudeAnalytics()]);
};

export { firebaseAnalyticsInstance, amplitudeAnalyticsInstance };
