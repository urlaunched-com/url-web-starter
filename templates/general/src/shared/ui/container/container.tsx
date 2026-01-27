import { FC } from "react";
import { twMerge } from "tailwind-merge";

import { IContainerProps } from "./container.types";

const Container: FC<IContainerProps> = ({ children, className }) => {
  const classes = twMerge("container desktop:mx-auto", className);

  return <div className={classes}>{children}</div>;
};

export default Container;
