"use client";

import { FC, memo, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { IIconProps } from "./icon.types";

const Icon: FC<IIconProps> = ({
  name,
  folder = "",
  Tag = "div",
  className,
  svgClass,
  onClick,
  ...props
}) => {
  const path = `/assets/icons/${folder ? `${folder}/` : ""}${name}.svg`;
  const [svgContent, setSvgContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSvg = async () => {
      try {
        const response = await fetch(path);
        const text = await response.text();
        setSvgContent(text);
      } catch (error) {
        console.error(`Failed to load SVG: ${path}`, error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSvg();
  }, [path]);

  if (isLoading) {
    return (
      <Tag className={twMerge("inline-block", className)} onClick={onClick}>
        <div className="max-h-full max-w-full" />
      </Tag>
    );
  }

  // Parse SVG and apply classes
  const parser = new DOMParser();
  const svgDoc = parser.parseFromString(svgContent, "image/svg+xml");
  const svgElement = svgDoc.querySelector("svg");

  if (!svgElement) {
    return (
      <Tag className={twMerge("inline-block", className)} onClick={onClick}>
        <img
          src={path}
          className={twMerge("max-h-full max-w-full", svgClass)}
          alt=""
        />
      </Tag>
    );
  }

  // Apply classes to the SVG element
  const svgClasses = twMerge("max-h-full max-w-full", svgClass);
  svgElement.setAttribute("class", svgClasses);

  if (svgClass) {
    const paths = svgElement.querySelectorAll(
      "path, circle, rect, ellipse, polygon, polyline",
    );
    paths.forEach((element) => {
      const fill = element.getAttribute("fill");
      if (fill && fill !== "none" && fill !== "transparent") {
        element.removeAttribute("fill");
      }
    });
  }

  const svgHTML = new XMLSerializer().serializeToString(svgElement);

  return (
    <Tag
      className={twMerge("inline-block", className)}
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: svgHTML }}
    />
  );
};

export default memo(Icon);
