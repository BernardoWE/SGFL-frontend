import React, { useMemo, useState } from "react";
import {
  PencilSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import {
  ActionButton,
  Actions,
  Carrier,
  ClearButton,
  Container,
  DateText,
  Description,
  EmptyCell,
  FilterButton,
  FilterCount,
  FilterList,
  Footer,
  Header,
  InvoiceNumber,
  Recipient,
  SearchContainer,
  SearchIcon,
  SearchInput,
  StatusBadge,
  StatusDot,
  Table,
  TableContainer,
  Title,
  Toolbar,
  TotalBadge,
} from "./styles";
import { formatCount } from "../../utils/formatCount";
import { getInvoiceSituation } from "../../utils/invoiceStatus";

const filters = [
  { id: "todas", label: "Todas as notas" },
  { id: "prazo-proximo", label: "Prazo próximo" },
  { id: "atencao", label: "Com atenção" },
  { id: "entregues", label: "Entregues" },
];

const formatDate = (date) => {
  if (!date) return "Não informado";
  const parsedDate = new Date(`${String(date).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return "Não informado";
  return parsedDate.toLocaleDateString("pt-BR");
};

const statusLabels = {
  entregue: "Entregue",
  atencao: "Com atenção",
  "prazo-proximo": "Prazo próximo",
  transito: "Em andamento",
};

export default function InvoiceTable({ invoices = [], loading = false, error = "", onEdit, onDelete }) {
  const [activeFilter, setActiveFilter] = useState("todas");
  const [search, setSearch] = useState("");

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const situation = getInvoiceSituation(invoice);
      const matchesFilter =
        activeFilter === "todas" ||
        (activeFilter === "entregues" && situation === "entregue") ||
        (activeFilter === "prazo-proximo" && situation === "prazo-proximo") ||
        (activeFilter === "atencao" && situation === "atencao");

      const searchText = search.toLowerCase().trim();
      const matchesSearch =
        !searchText ||
        String(invoice.number || "").toLowerCase().includes(searchText) ||
        String(invoice.customer || "").toLowerCase().includes(searchText) ||
        String(invoice.carrier || "").toLowerCase().includes(searchText) ||
        String(invoice.company || "").toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [invoices, activeFilter, search]);

  const counts = useMemo(() => {
    const result = {
      todas: invoices.length,
      "prazo-proximo": 0,
      atencao: 0,
      entregues: 0,
    };

    invoices.forEach((invoice) => {
      const situation = getInvoiceSituation(invoice);
      if (situation === "prazo-proximo") result["prazo-proximo"] += 1;
      if (situation === "atencao") result.atencao += 1;
      if (situation === "entregue") result.entregues += 1;
    });

    return result;
  }, [invoices]);

  return (
    <Container>
      <Header>
        <div>
          <Title>Notas fiscais</Title>
          <Description>Acompanhe suas notas fiscais e entregas em um só lugar.</Description>
        </div>
        <TotalBadge>{invoices.length} notas cadastradas</TotalBadge>
      </Header>

      <Toolbar>
        <FilterList>
          {filters.map((filter) => (
            <FilterButton
              key={filter.id}
              $active={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
              <FilterCount $active={activeFilter === filter.id}>
                {formatCount(counts[filter.id] ?? 0)}
              </FilterCount>
            </FilterButton>
          ))}
        </FilterList>

        <SearchContainer>
          <SearchIcon>⌕</SearchIcon>
          <SearchInput
            type="text"
            placeholder="Localizar nota fiscal..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && <ClearButton onClick={() => setSearch("")}>×</ClearButton>}
        </SearchContainer>
      </Toolbar>

      <TableContainer>
        <Table>
          <thead>
            <tr>
              <th>Número da nota</th>
              <th>Destinatário</th>
              <th>Transportadora</th>
              <th>Previsão de entrega</th>
              <th>Data da entrega</th>
              <th>Situação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><EmptyCell colSpan="7">Carregando notas fiscais...</EmptyCell></tr>
            ) : error ? (
              <tr><EmptyCell colSpan="7">Não foi possível carregar as notas. Verifique se o backend está funcionando.</EmptyCell></tr>
            ) : filteredInvoices.length === 0 ? (
              <tr><EmptyCell colSpan="7">Nenhuma nota fiscal encontrada.</EmptyCell></tr>
            ) : (
              filteredInvoices.map((invoice) => {
                const situation = getInvoiceSituation(invoice);
                return (
                  <tr key={invoice.id}>
                    <td><InvoiceNumber>{invoice.number || "Sem número"}</InvoiceNumber></td>
                    <td><Recipient>{invoice.customer || "Não informado"} <br />{invoice.destination || "Não informado"}</Recipient></td>
                    <td><Carrier>{invoice.carrier || "Não informada"}</Carrier></td>
                    <td><DateText>{formatDate(invoice.estimate)}</DateText></td>
                    <td>
                      <DateText>
                        {invoice.deliveredAt || invoice.deliveryDate
                          ? formatDate(invoice.deliveredAt || invoice.deliveryDate)
                          : "Aguardando entrega"}
                      </DateText>
                    </td>
                    <td>
                      <StatusBadge $status={situation}>
                        <StatusDot $status={situation} />
                        {statusLabels[situation]}
                      </StatusBadge>
                    </td>
                    <td>
                      <Actions>
                        <ActionButton type="button" title="Editar nota" aria-label={`Editar nota ${invoice.number}`} onClick={() => onEdit?.(invoice)}>
                          <PencilSimpleIcon size={17} />
                        </ActionButton>
                        <ActionButton type="button" $danger title="Excluir nota" aria-label={`Excluir nota ${invoice.number}`} onClick={() => onDelete?.(invoice)}>
                          <TrashIcon size={17} />
                        </ActionButton>
                      </Actions>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </Table>
      </TableContainer>

      <Footer>
        <span>Exibindo {filteredInvoices.length} de {invoices.length} notas</span>
      </Footer>
    </Container>
  );
}
