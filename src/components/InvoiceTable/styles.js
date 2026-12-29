import styled from "styled-components";

// ESTILIZAÇÃO

export const Container = styled.section`
  width: 100%;
  background: ${props => props.theme.white};
  border: 1px solid #e8ebf0;
  border-radius: 12px;
  overflow: hidden;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 24px;
  border-bottom: 1px solid #edf0f3;

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const Title = styled.h2`
  margin: 0;
  color: #172033;
  font-size: 20px;
  font-weight: 700;
`;

export const Description = styled.p`
  margin: 6px 0 0;
  color: #7b8494;
  font-size: 13px;
`;

export const TotalBadge = styled.span`
  padding: 8px 12px;
  border-radius: 7px;
  background: #f3f5f8;
  color: #566174;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
`;

export const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding: 18px 24px;

  @media (max-width: 900px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

export const FilterList = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
`;

export const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border: 1px solid ${({ $active }) =>
    $active ? props=> props.theme.lighterGreen : "transparent"};
  border-radius: 7px;
  background: ${({ $active }) => ($active ? props=> props.theme.grayishWhite : "transparent")};
  color: ${({ $active }) => ($active ? props=> props.theme.deepGreen : "#687386")};
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: ${props=> props.theme.lighterGreen} ;
  }
`;

export const FilterCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 5px;
  background: ${({ $active }) => ($active ? props=> props.theme.lighterGreen : "#f0f2f5")};
  color: ${({ $active }) => ($active ? props=> props.theme.deepGreen : "#778194")};
  font-size: 11px;
`;

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  width: 270px;
  height: 38px;
  padding: 0 10px;
  border: 1px solid #e3e7ed;
  border-radius: 7px;
  background: #fff;

  &:focus-within {
    border-color: ${props=> props.theme.lightGreen};
    box-shadow: 0 0 0 3px #eff6ff;
  }

  @media (max-width: 900px) {
    width: 100%;
    box-sizing: border-box;
  }
`;

export const SearchIcon = styled.span`
  margin-right: 8px;
  color: #8b95a5;
  font-size: 22px;
`;

export const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  color: #273247;
  font-size: 12px;

  &::placeholder {
    color: #a0a8b5;
  }
`;

export const ClearButton = styled.button`
  border: none;
  background: transparent;
  color: #8791a1;
  font-size: 20px;
  cursor: pointer;
`;

export const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  thead {
    background: #f8f9fb;
  }

  th {
    padding: 14px 24px;
    color: #7c8798;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }

  td {
    padding: 17px 24px;
    border-top: 1px solid #f0f2f5;
    font-size: 13px;
    white-space: nowrap;
  }

  tbody tr {
    transition: background 0.2s;
  }

  tbody tr:hover {
    background: #fafbfd;
  }

  @media (max-width: 700px) {
    min-width: 750px;
  }
`;

export const InvoiceNumber = styled.span`
  color: ${props=> props.theme.secondDeepGreen};
  font-weight: 700;
  letter-spacing: 1px;
`;

export const Recipient = styled.span`
  color: #344054;
  font-weight: 600;
`;

export const Carrier = styled.span`
  color: #697586;
`;

export const DateText = styled.span`
  color: #566174;
  font-weight: 500;
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;

  background: ${({ $status }) => {
    if ($status === "entregue") return "#eaf8ef";
    if ($status === "atencao") return "#fff0ed";
    if ($status === "prazo-proximo") return "#fff7e6";
    return "#edf4ff";
  }};

  color: ${({ $status }) => {
    if ($status === "entregue") return "#16834a";
    if ($status === "atencao") return "#d94835";
    if ($status === "prazo-proximo") return "#b7791f";
    return "#2563eb";
  }};
`;

export const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;

  background: ${({ $status }) => {
    if ($status === "entregue") return "#22a05a";
    if ($status === "atencao") return "#e45b48";
    if ($status === "prazo-proximo") return "#e6a23c";
    return "#3b82f6";
  }};
`;

export const EmptyCell = styled.td`
  padding: 40px 24px !important;
  color: #8b95a5;
  text-align: center;
`;

export const Footer = styled.div`
  padding: 15px 24px;
  border-top: 1px solid #edf0f3;
  color: #8993a2;
  font-size: 12px;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid #e3e7ed;
  border-radius: 7px;
  background: #fff;
  color: ${({ $danger }) => ($danger ? '#d94835' : '#2b7459')};
  cursor: pointer;

  &:hover {
    background: ${({ $danger }) => ($danger ? '#fff0ed' : '#e3eddf')};
  }
`;
