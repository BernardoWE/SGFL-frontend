function parseDateOnly(value) {
  if (!value) return null;
  const normalized = String(value).slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalized);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export function getInvoiceSituation(invoice) {
  const status = String(invoice.status || "").toLowerCase().trim();

  if (["delivered", "entregue", "delivered_success"].includes(status)) {
    return "entregue";
  }

  if (["issue", "problema", "atencao", "attention"].includes(status)) {
    return "atencao";
  }

  const deadline = parseDateOnly(invoice.estimate);
  if (!deadline) return "transito";

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const difference = Math.round((deadline - today) / 86400000);

  if (difference < 0) return "atencao";
  if (difference <= 3) return "prazo-proximo";

  return "transito";
}
