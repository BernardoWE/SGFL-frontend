import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSearchParams, useParams } from "react-router-dom";

import api, { getApiErrorMessage } from "../../services/api";
import { formValuesToInvoice, invoiceToFormValues, companyOptions, carrierOptions } from "../../utils/invoiceForm";
import {
  AddNota,
  Button,
  Input,
  InputWrapper,
  SelectCompanies,
  SpanErrorMessage,
  TextArea,
} from "./styles";

const schema = yup.object({
  numero: yup.string().trim().required("O número da nota é obrigatório").matches(/^[0-9]+$/, "O número da nota deve conter apenas números"),
  cliente: yup.string().trim().required("Cliente é obrigatório"),
  valor: yup.number().typeError("O valor deve ser um número").required("Valor é obrigatório").positive("O valor deve ser maior que zero"),
  empresa: yup.object().nullable().required("Empresa é obrigatória"),
  transportadora: yup.object().nullable().required("Transportadora é obrigatória"),
  emissao: yup.string().required("Data de emissão é obrigatória"),
  dataEntrega: yup.string().nullable(),
  prevEntrega: yup.string().nullable(),
  observacao: yup.string().max(5000, "A observação deve ter até 5000 caracteres"),
});

export function EditNotas({ onSaved }) {
  // const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [searchParams] = useSearchParams();
  const { id: routeId } = useParams();

  const id = searchParams.get("editar") || routeId;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      numero: "",
      cliente: "",
      empresa: null,
      transportadora: null,
      valor: "",
      emissao: "",
      prevEntrega: "",
      dataEntrega: "",
      observacao: "",
    },
  });

  const loadInvoice = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get(`/api/invoices/${id}`);
      setInvoice(response.data);
      reset(invoiceToFormValues(response.data));
    } catch (error) {
      toast.error(getApiErrorMessage(error));
      navigate("/notas", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [id, navigate, reset]);

  useEffect(() => {
    loadInvoice();
  }, [loadInvoice]);

  const onSubmit = async (values) => {
    if (!invoice) return;
    setSaving(true);

    try {
      const payload = formValuesToInvoice(values, invoice.status);
      await api.patch(`/api/invoices/${id}`, payload);
      toast.success("Nota fiscal atualizada com sucesso!");
      if (onSaved) {
        await onSaved();
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <AddNota><p>Carregando nota fiscal...</p></AddNota>;
  }

  if (!invoice) return null;

  return (
    <AddNota>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Editar nota fiscal</h2>
        <p>Altere os dados necessários e salve as modificações.</p>

        <InputWrapper>
          <label htmlFor="numero">Número da nota *</label>
          <Input id="numero" type="text" inputMode="numeric" {...register("numero")} />
          <SpanErrorMessage>{errors.numero?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="cliente">Cliente *</label>
          <Input id="cliente" type="text" {...register("cliente")} />
          <SpanErrorMessage>{errors.cliente?.message}</SpanErrorMessage>
        </InputWrapper>
        
        <InputWrapper>
          <label htmlFor="destino">Cidade / UF *</label>
          <Input id="destino" type="text" placeholder="Destino do Cliente" {...register("destino")} />
          <SpanErrorMessage>{errors.destino?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label>Empresa *</label>
          <Controller
            name="empresa"
            control={control}
            render={({ field }) => (
              <SelectCompanies
                {...field}
                options={companyOptions}
                placeholder="Selecione uma empresa"
                isClearable
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: "#E3EDDF",
                    border: "1px solid #E3EDDF",
                    borderRadius: "10px",
                    boxShadow: "none",
                  }),
                  input: (base) => ({ ...base, color: "#030303" }),
                  option: (base, state) => ({
                    ...base,
                    backgroundColor: state.isSelected ? "#2b7459" : state.isFocused ? "#E3EDDF" : "#fff",
                    color: state.isSelected ? "#fff" : "#1f2937",
                    cursor: "pointer",
                  }),
                }}
              />
            )}
          />
          <SpanErrorMessage>{errors.empresa?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label>Transportadora *</label>
          <Controller
            name="transportadora"
            control={control}
            render={({ field }) => (
              <SelectCompanies
                {...field}
                options={carrierOptions}
                placeholder="Selecione uma transportadora"
                isClearable
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: "#E3EDDF",
                    border: "1px solid #E3EDDF",
                    borderRadius: "10px",
                    boxShadow: "none",
                  }),
                  input: (base) => ({ ...base, color: "#030303" }),
                  option: (base, state) => ({
                    ...base,
                    backgroundColor: state.isSelected ? "#2b7459" : state.isFocused ? "#E3EDDF" : "#fff",
                    color: state.isSelected ? "#fff" : "#1f2937",
                    cursor: "pointer",
                  }),
                }}
              />
            )}
          />
          <SpanErrorMessage>{errors.empresa?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="valor">Valor (R$) *</label>
          <Input id="valor" type="number" min="0.01" step="0.01" {...register("valor", { valueAsNumber: true })} />
          <SpanErrorMessage>{errors.valor?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="emissao">Emissão *</label>
          <Input id="emissao" type="date" {...register("emissao")} />
          <SpanErrorMessage>{errors.emissao?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="prevEntrega">Previsão de entrega</label>
          <Input id="prevEntrega" type="date" {...register("prevEntrega")} />
          <SpanErrorMessage>{errors.prevEntrega?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="dataEntrega">Data da entrega (preencha se já foi entregue)</label>
          <Input id="dataEntrega" type="date" {...register("dataEntrega")} />
          <SpanErrorMessage>{errors.dataEntrega?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="observacao">Observações</label>
          <TextArea id="observacao" {...register("observacao")} />
          <SpanErrorMessage>{errors.observacao?.message}</SpanErrorMessage>
        </InputWrapper>

        <Button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Salvar alterações"}
        </Button>
      </form>
    </AddNota>
  );
}
