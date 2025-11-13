import { Metadata, Viewport } from "next";
import { NextIntlClientProvider, useMessages } from "next-intl";
import { getTranslations } from "next-intl/server";
import React, { FC, PropsWithChildren } from "react";

import { AnalyticsProvider, classname, E_SupportedLocales, StoreProvider } from "@/core";

import "@/core/styles/main.scss";
import { Footer, Header } from "@/widgets";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;

  const { locale } = params;

  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL("https://canonical.com"),
    title: t("home.title"),
    description: t("home.description"),
    openGraph: {
      title: t("home.openGraph.title"),
      description: t("home.openGraph.description"),
      url: "/",
      type: "website",
      images: "/assets/images/meta-picture.png",
      siteName: "WebStarter"
    },
    alternates: {
      canonical: "/"
    },
    icons: [
      {
        url: "/assets/icons/favicons/favicon-20x20.png",
        sizes: "20x20",
        type: "image/png"
      },
      {
        url: "/assets/icons/favicons/favicon-29x29.png",
        sizes: "29x29",
        type: "image/png"
      },
      {
        url: "/assets/icons/favicons/favicon-40x40.png",
        sizes: "40x40",
        type: "image/png"
      },
      {
        url: "/assets/icons/favicons/favicon-60x60.png",
        sizes: "60x60",
        type: "image/png"
      },
      {
        url: "/assets/icons/favicons/favicon-80x80.png",
        sizes: "80x80",
        type: "image/png"
      },
      {
        url: "/assets/icons/favicons/favicon-120x120.png",
        sizes: "120x120",
        type: "image/png"
      },
      {
        url: "/assets/icons/favicons/favicon-180x180.png",
        sizes: "180x180",
        type: "image/png"
      },
      {
        rel: "manifest",
        url: "/manifest"
      }
    ]
  };
}

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false
};

interface IRootLayoutProps {
  params: {
    locale: E_SupportedLocales;
  };
}

const RootLayout: FC<PropsWithChildren<IRootLayoutProps>> = props => {
  const { locale } = props.params;

  const { children } = props;

  const messages = useMessages();

  return (
    <html lang={locale}>
      <head lang={locale || E_SupportedLocales.EN} />
      <body className={classname}>
        <StoreProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <AnalyticsProvider>
              <Header />
              <main className="main">{children}</main>
              <Footer />
            </AnalyticsProvider>
          </NextIntlClientProvider>
        </StoreProvider>
      </body>
    </html>
  );
};

export default RootLayout;
