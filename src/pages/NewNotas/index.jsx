import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api, { getApiErrorMessage } from "../../services/api";
import { formValuesToInvoice, companyOptions, carrierOptions } from "../../utils/invoiceForm";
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
  numero: yup
    .string()
    .trim()
    .required("O número da nota é obrigatório")
    .matches(/^[0-9]+$/, "O número da nota deve conter apenas números"),
  cliente: yup.string().trim().required("Cliente é obrigatório"),
  destino: yup.string().trim().required("Destino é obrigatório"),
  valor: yup
    .number()
    .typeError("O valor deve ser um número")
    .required("Valor é obrigatório")
    .positive("O valor deve ser maior que zero"),
  empresa: yup.object().nullable().required("Empresa é obrigatória"),
  transportadora: yup.object().nullable().required("Transportadora é obrigatória"),
  emissao: yup.string().required("Data de emissão é obrigatória"),
  dataEntrega: yup.string().nullable(),
  prevEntrega: yup.string().nullable(),
  observacao: yup.string().max(5000, "A observação deve ter até 5000 caracteres"),
});

export function NewNotas() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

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
      destino: "",
      empresa: null,
      transportadora: null,
      valor: "",
      emissao: "",
      prevEntrega: "",
      dataEntrega: "",
      observacao: "",
    },
  });

  const onSubmit = async (values) => {
    setSaving(true);

    try {
      const payload = formValuesToInvoice(values, "pending");
      await api.post("/api/invoices", payload);
      toast.success("Nota fiscal cadastrada com sucesso!");
      reset();
      navigate("/notas");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AddNota>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Adicionar nota fiscal</h2>
        <p>Informe os dados da nota e da entrega. Campos com * são obrigatórios.</p>

        <InputWrapper>
          <label htmlFor="numero">Número da nota *</label>
          <Input id="numero" type="text" inputMode="numeric" placeholder="Ex: 123" {...register("numero")} />
          <SpanErrorMessage>{errors.numero?.message}</SpanErrorMessage>
        </InputWrapper>

        <InputWrapper>
          <label htmlFor="cliente">Cliente *</label>
          <Input id="cliente" type="text" placeholder="Nome do cliente" {...register("cliente")} />
          <SpanErrorMessage>{errors.cliente?.message}</SpanErrorMessage>
        </InputWrapper>

         <InputWrapper>
          <label htmlFor="destino">Cidade / UF *</label>
          <Input id="destino" type="text" placeholder="Destino do Cliente" {...register("destino")} />
          <SpanErrorMessage>{errors.destino?.message}</SpanErrorMessage>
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
          <SpanErrorMessage>{errors.transportadora?.message}</SpanErrorMessage>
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
          <label htmlFor="valor">Valor (R$) *</label>
          <Input id="valor" type="number" min="0.01" step="0.01" placeholder="Ex: 1500.00" {...register("valor", { valueAsNumber: true })} />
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
          <TextArea id="observacao" {...register("observacao")} placeholder="Informações adicionais sobre a nota" />
          <SpanErrorMessage>{errors.observacao?.message}</SpanErrorMessage>
        </InputWrapper>

        <Button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Adicionar nota"}
        </Button>
      </form>
    </AddNota>
  );
}
