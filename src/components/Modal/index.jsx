import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ModalContainer, ModalContent, CloseButton } from "./styles";

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <ModalContainer onClick={onClose}>
      <ModalContent onClick={(event) => event.stopPropagation()}>
        <CloseButton onClick={onClose} aria-label="Fechar modal">
          &times;
        </CloseButton>

        {children}
      </ModalContent>
    </ModalContainer>,
    document.body
  );
}

export default Modal;