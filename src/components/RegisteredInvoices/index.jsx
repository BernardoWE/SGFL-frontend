import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  ContainerNotasCadastrada,
  CardNotaCadastrada,
  InformationNota,
  ObservationText,
  DeleteButton,
  EditButton,
} from "./styles";
import { formatDate } from "../../utils/formatDate";
import { formatPrice } from "../../utils/formatPrice";
import api, { fetchAllInvoices, getApiErrorMessage } from "../../services/api";

export function RegisteredInvoices({ onEdit }) {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchAllInvoices()
      .then((data) => {
        if (active) setInvoices(data);
      })
      .catch((error) => {
        if (active) toast.error(getApiErrorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleDelete(invoice) {
    const confirmed = window.confirm(`Deseja excluir a nota ${invoice.number}?`);
    if (!confirmed) return;

    try {
      await api.delete(`/api/invoices/${invoice.id}`);
      setInvoices((current) => current.filter((item) => item.id !== invoice.id));
      toast.success("Nota fiscal excluída.");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  return (
    <ContainerNotasCadastrada>
      <h2>Notas cadastradas ({invoices.length})</h2>
      {loading ? <p>Carregando notas...</p> : null}
      {!loading && invoices.length === 0 ? <p>Nenhuma nota cadastrada.</p> : null}
      {invoices.map((invoice) => (
        <CardNotaCadastrada key={invoice.id}>
          <div>
            <h2>NF {invoice.number}</h2>
            <p>{invoice.status}</p>
          </div>
          <InformationNota>
            <p>{invoice.company || "Empresa não informada"} ·</p>
            <p>{invoice.customer || "Cliente não informado"} ·</p>
            <p>{invoice.amount == null ? "Valor não informado" : formatPrice(Number(invoice.amount))} ·</p>
            <p>Emitida em: {formatDate(invoice.issueDate)} ·</p>
            <p>Previsão: {formatDate(invoice.estimate)} ·</p>
            <p>Entrega: {formatDate(invoice.deliveredAt)}</p>
          </InformationNota>
          <ObservationText>
            <p>{invoice.notes || "Sem observações"}</p>
          </ObservationText>
          <div>
            <DeleteButton type="button" onClick={() => handleDelete(invoice)}>
              Excluir nota
            </DeleteButton>
            <EditButton type="button" onClick={() => onEdit?.(invoice)}>
              Editar nota
            </EditButton>
          </div>
        </CardNotaCadastrada>
      ))}
    </ContainerNotasCadastrada>
  );
}
