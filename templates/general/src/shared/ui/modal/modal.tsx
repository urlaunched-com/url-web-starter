"use client";

import { FC, useCallback, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { MODAL_ANIMATION } from "@/shared/config";
import { IModalProps } from "./modal.types";

const Modal: FC<IModalProps> = ({ onClose, children, className, isOpen }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showContent, setShowContent] = useState(false);

  const handleClose = useCallback(() => {
    setShowContent(false);

    setTimeout(() => {
      dialogRef.current?.close();
      onClose?.();
    }, MODAL_ANIMATION.DEFAULT_DELAY);
  }, [onClose]);

  const handleOpen = useCallback(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
      requestAnimationFrame(() => setShowContent(true));
    }
  }, []);

  useEffect(() => {
    if (isOpen && !dialogRef.current?.open) handleOpen();
    else if (!isOpen && dialogRef.current?.open) handleClose();
  }, [isOpen, handleOpen, handleClose]);

  return (
    <dialog
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className={twMerge(
        "m-auto bg-transparent transition-opacity duration-500 outline-none",
        showContent ? "opacity-100" : "pointer-events-none opacity-0",
        "backdrop:cursor-pointer backdrop:bg-[#202020]/50 backdrop:opacity-0 backdrop:backdrop-blur-sm backdrop:transition-opacity backdrop:duration-500",
        showContent && "backdrop:opacity-100",
      )}
    >
      <div
        className={twMerge(
          "transition-transform duration-500 ease-out",
          showContent ? "scale-100" : "scale-95",
          "rounded-lg bg-white p-6 shadow-lg",
          className,
        )}
      >
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
