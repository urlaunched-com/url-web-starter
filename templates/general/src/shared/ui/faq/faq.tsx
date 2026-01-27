import { FC } from "react";
import { twMerge } from "tailwind-merge";
import { IFaqProps } from "./faq.types";

const Faq: FC<IFaqProps> = ({ className, name }) => {
  const containerClasses = twMerge("group mx-auto max-w-xl", className);

  const detailsClasses =
    "w-full cursor-pointer overflow-hidden border border-b-0 border-black px-12 py-6 open:pb-2";

  const animatedClasses =
    "max-h-0 overflow-hidden transition-[max-height] duration-300 group-has-[details:open]:max-h-dvh";

  const contentBaseClasses = "w-full border border-t-0 border-black px-12";

  const contentClasses = twMerge(animatedClasses, contentBaseClasses);

  return (
    <div className={containerClasses}>
      <details name={name} className={detailsClasses}>
        <summary className="mb-4 list-none outline-none">
          <h3 className="text-lg font-bold"></h3>
        </summary>
      </details>
      <div className={contentClasses}></div>
    </div>
  );
};

export default Faq;
