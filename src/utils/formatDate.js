export function formatDate(date) {
  if (!date) return "Não informado";

  const [year, month, day] = String(date).slice(0, 10).split("-");
  if (!year || !month || !day) return "Não informado";

  return `${day}/${month}/${year}`;
}
