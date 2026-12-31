import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useSearchParams } from "react-router-dom";
import {
  ArrowCounterClockwiseIcon,
  PlusIcon,
  ArrowUpRightIcon,
  FileTextIcon,
  ClockIcon,
  WarningIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react";
import { toast } from "react-toastify";

import api, { fetchAllInvoices, getApiErrorMessage } from "../../services/api";
import InvoiceTable from "../../components/InvoiceTable";
import { getInvoiceSituation } from "../../utils/invoiceStatus";
import {
  Container,
  Header,
  MainDiv,
  Page,
  Resume,
  ResumeCard,
  SectionContainer,
  SpanResumeCard,
  ResumeHeader,
  Priorities,
  PrioritiesContainer,
  BackToTop,
} from "./styles";
import Modal from "../../components/Modal";
import { EditNotas } from "../EditNotas";

function App() {

  const [searchParams, setSearchParams] = useSearchParams();

  const editId = searchParams.get("editar");

  function handleEditNota(nota) {
    if (!nota?.id) {
      console.error("Nota sem identificador");
      return;
    }

    setSearchParams((params) => {
      const newParams = new URLSearchParams(params);
      newParams.set("editar", nota.id);
      return newParams;
    });
  }

  function handleCloseEditModal() {
    setSearchParams((params) => {
      const newParams = new URLSearchParams(params);
      newParams.delete("editar");
      return newParams;
    }, { replace: true });
  }

  const navigate = useNavigate();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const loadInvoices = useCallback(async ({ showToast = false } = {}) => {
    setRefreshing(true);
    try {
      const result = await fetchAllInvoices();
      setInvoices(result);
      setLoadError("");
      if (showToast) toast.success("Notas fiscais atualizadas.");
    } catch (error) {
      setLoadError(getApiErrorMessage(error));
      toast.error(getApiErrorMessage(error));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadInvoices();
  }, [loadInvoices]);

  async function handleInvoiceUpdated() {
    // Atualiza as notas consultando novamente o backend
    await loadInvoices();
    handleCloseEditModal()

  }

  const summary = useMemo(() => {
    const result = {
      total: invoices.length,
      dueSoon: 0,
      attention: 0,
      delivered: 0,
    };

    invoices.forEach((invoice) => {
      const situation = getInvoiceSituation(invoice);
      if (situation === "prazo-proximo") result.dueSoon += 1;
      if (situation === "atencao") result.attention += 1;
      if (situation === "entregue") result.delivered += 1;
    });

    return result;
  }, [invoices]);

  // const handleDelete = async (invoice) => {
  //   const confirmed = window.confirm(
  //     `Deseja realmente excluir a nota ${invoice.number}? Essa ação não poderá ser desfeita.`
  //   );
  //   if (!confirmed) return;

  //   try {
  //     await api.delete(`/api/invoices/${invoice.id}`);
  //     setInvoices((current) => current.filter((item) => item.id !== invoice.id));
  //     toast.success("Nota fiscal excluída.");
  //   } catch (error) {
  //     toast.error(getApiErrorMessage(error));
  //   }
  // };
  const handleDelete = async (invoice) => {
    const result = await Swal.fire({
      title: 'Tem certeza?',
      text: 'Essa nota será excluída.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d33',
    })

    if (!result.isConfirmed) return

    try {
      await api.delete(`/api/invoices/${invoice.id}`);
      setInvoices((current) => current.filter((item) => item.id !== invoice.id));
      toast.success("Nota fiscal excluída.");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }

    // const newNotas = notas.filter((nota) => nota.numero !== numero)

    // setNotas(newNotas)
    // updateLocalStorage(newNotas)
  }

  return (
    <MainDiv>
      <SectionContainer>
        <Container>
          <Header>
            <span>NF</span>
            <div>
              <h1>Controle de Notas Fiscais</h1>
              <p>Cadastre e acompanhe o status de cada nota</p>
            </div>
          </Header>

          <Page>
            <ResumeHeader>
              <div className="overview">
                <p>CONTROLE QUE ACOMPANHA VOCÊ</p>
                <h2>Visão geral</h2>
                <p>Mais clareza nas entregas. Menos surpresas no caminho.</p>
              </div>
              <div className="divButtons">
                <button type="button" onClick={() => loadInvoices({ showToast: true })} disabled={refreshing}>
                  <ArrowCounterClockwiseIcon /> {refreshing ? "Atualizando..." : "Atualizar notas"}
                </button>
                <button type="button" onClick={() => navigate("/nova-nota")}>
                  <PlusIcon /> Nova nota fiscal
                </button>
              </div>
            </ResumeHeader>

            <Resume>
              <ResumeCard>
                <div className="resumeCardDiv">
                  <h2>Notas Monitoradas</h2>
                  <FileTextIcon size={20} />
                </div>
                <div className="resumeCardDiv">
                  <p>{loading ? "—" : summary.total}</p>
                  <ArrowUpRightIcon color="#738078" />
                </div>
                <SpanResumeCard>Todas as notas cadastradas</SpanResumeCard>
              </ResumeCard>

              <ResumeCard>
                <div className="resumeCardDiv">
                  <h2>Prazo próximo</h2>
                  <ClockIcon color="#C88624" size={20} />
                </div>
                <div className="resumeCardDiv">
                  <p>{loading ? "—" : summary.dueSoon}</p>
                  <ArrowUpRightIcon color="#738078" />
                </div>
                <SpanResumeCard>Previsão nos próximos 3 dias</SpanResumeCard>
              </ResumeCard>

              <ResumeCard>
                <div className="resumeCardDiv">
                  <h2>Precisam de atenção</h2>
                  <WarningIcon color="#ff3205" size={20} />
                </div>
                <div className="resumeCardDiv">
                  <p>{loading ? "—" : summary.attention}</p>
                  <ArrowUpRightIcon color="#738078" />
                </div>
                <SpanResumeCard $status="paid">Ocorrências e entregas atrasadas</SpanResumeCard>
              </ResumeCard>

              <ResumeCard>
                <div className="resumeCardDiv">
                  <h2>Entrega concluída</h2>
                  <CheckCircleIcon color="#123B2C" size={20} />
                </div>
                <div className="resumeCardDiv">
                  <p>{loading ? "—" : summary.delivered}</p>
                  <ArrowUpRightIcon color="#738078" />
                </div>
                <SpanResumeCard>Chegaram ao destino</SpanResumeCard>
              </ResumeCard>
            </Resume>

            <Priorities>
              <PrioritiesContainer>
                <ClockIcon color="#123B2C" size={48} />
                <div>
                  <h2>Antecipe o próximo passo.</h2>
                  <p>Confira as notas com prazo próximo e evite que uma entrega vire um problema.</p>
                </div>
                <a href="#notas-fiscais">Ver notas prioritárias <ArrowUpRightIcon color="#738078" /></a>
              </PrioritiesContainer>
            </Priorities>

            <div id="notas-fiscais">
              <InvoiceTable
                invoices={invoices}
                loading={loading}
                error={loadError}
                onEdit={handleEditNota}
                onDelete={handleDelete}
              />
            </div>
            <button
            >ARROZ</button>
            <Modal
              isOpen={Boolean(searchParams.get("editar"))}
              onClose={handleCloseEditModal}
            >
              {searchParams.get("editar") && (
                <EditNotas
                  key={editId}
                  onSaved={handleInvoiceUpdated}
                />
              )}
            </Modal>
            <BackToTop onClick={() => document.getElementById("main-content")?.scrollTo({
              top: 0,
              behavior: "smooth",
            })
            }
            >Voltar ao topo
            </BackToTop>
          </Page>
        </Container>
      </SectionContainer>
    </MainDiv>
  );
}

export default App;
