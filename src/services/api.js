import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL || "http://localhost:3001").replace(/\/+$/, "");

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export async function fetchAllInvoices() {
  const invoices = [];
  let page = 1;
  let totalPages = 1;

  do {
    const response = await api.get("/api/invoices", {
      params: { page, limit: 100 },
    });

    const payload = response.data;
    const pageInvoices = Array.isArray(payload)
      ? payload
      : payload?.data;

    if (!Array.isArray(pageInvoices)) {
      throw new Error("A API retornou uma resposta inesperada ao listar as notas.");
    }

    invoices.push(...pageInvoices);
    totalPages = Number(payload?.pagination?.totalPages || 1);
    page += 1;
  } while (page <= totalPages);

  return invoices;
}

export function getApiErrorMessage(error) {
  return (
    error?.response?.data?.error ||
    error?.response?.data?.message ||
    error?.message ||
    "Não foi possível comunicar com o servidor."
  );
}

export default api;
