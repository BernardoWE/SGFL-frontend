import { ReceiptIcon, PlusCircleIcon } from "@phosphor-icons/react";

export const navLinks = [
  {
    id: 1,
    label: "Notas fiscais",
    path: "/notas",
    icon: <ReceiptIcon />,
  },
  {
    id: 2,
    label: "Adicionar nota",
    path: "/nova-nota",
    icon: <PlusCircleIcon />,
  },
];
