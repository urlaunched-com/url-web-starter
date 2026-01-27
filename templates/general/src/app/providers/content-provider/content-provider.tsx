import React, { FC, PropsWithChildren } from "react";
import { Footer, Header } from "@/shared/ui";

const ContentProvider: FC<PropsWithChildren> = ({ children }) => {
  return (
    <>
      <div className="flex h-auto max-h-full min-h-screen w-auto max-w-full flex-col flex-nowrap items-stretch justify-start">
        <main className="relative">{children}</main>
      </div>
      <Footer />
    </>
  );
};
export default ContentProvider;
