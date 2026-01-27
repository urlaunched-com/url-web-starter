"use client";

import { useParams } from "next/navigation";
import { Locale, useLocale } from "next-intl";
import { useCallback, useTransition } from "react";
import { useLocalePathname, useLocaleRouter } from "@/shared/ui";

export const useChangeLocale = (targetLocale: Locale) => {
  const router = useLocaleRouter();
  const pathname = useLocalePathname();
  const params = useParams();
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();

  const newRoute = { pathname, params };

  const handleChangeLocale = useCallback(() => {
    if (locale === targetLocale) return;

    startTransition(() => {
      router.replace(newRoute, { locale: targetLocale });
    });
  }, [router, newRoute, targetLocale]);

  return {
    isPending,
    handleChangeLocale,
  };
};
