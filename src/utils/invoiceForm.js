export const companyOptions = [
  { value: "Odontomaster", label: "Odontomaster" },
  { value: "Bhdental", label: "Bhdental" },
  { value: "Dentemed", label: "Dentemed" },
  { value: "Miamimed", label: "Miamimed" },
  { value: "Betaniamed", label: "Betaniamed" },
  { value: "Odontoprime", label: "Odontoprime" },
];

export const carrierOptions = [
  { value: "Braspress", label: "Braspress" },
  { value: "Magalhães", label: "Magalhães" },
  { value: "Rodonaves", label: "Rodonaves" },
  { value: "Correios", label: "Correios" },
  { value: "MB de Souza", label: "MB de Souza" },
];

function normalizeDate(value) {
  if (!value) return "";
  return String(value).slice(0, 10);
}

export function invoiceToFormValues(invoice) {
  const companyValue = invoice.company || "";
  const carrierValue = invoice.carrier || "";

  return {
    numero: invoice.number || "",
    cliente: invoice.customer || "",
    destino: invoice.destination || "",
    empresa: companyOptions.find((option) => option.value === companyValue) ||
      (companyValue ? { value: companyValue, label: companyValue } : null),
    transportadora: carrierOptions.find((option) => option.value === carrierValue) ||
      (carrierValue ? { value: carrierValue, label: carrierValue } : null),
    valor: invoice.amount === null || invoice.amount === undefined
      ? ""
      : Number(invoice.amount),
    emissao: normalizeDate(invoice.issueDate),
    prevEntrega: normalizeDate(invoice.estimate),
    dataEntrega: normalizeDate(invoice.deliveredAt || invoice.deliveryDate),
    observacao: invoice.notes || "",
  };
}

export function formValuesToInvoice(values, currentStatus = "pending") {
  const deliveredAt = values.dataEntrega || null;

  return {
    number: String(values.numero).trim(),
    customer: String(values.cliente).trim(),
    destination: String(values.destino).trim(),
    company: values.empresa?.value || values.empresa?.label || null,
    carrier: values.transportadora?.value || values.transportadora?.label || null,
    amount: Number(values.valor),
    issueDate: values.emissao || null,
    estimate: values.prevEntrega || null,
    deliveredAt,
    status: deliveredAt
      ? "delivered"
      : currentStatus === "delivered"
        ? "pending"
        : currentStatus || "pending",
    notes: values.observacao?.trim() || null,
  };
}
