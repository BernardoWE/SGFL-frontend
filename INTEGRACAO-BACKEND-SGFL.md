# Integração do frontend SGFL com a API

## Configuração

1. Copie `.env.example` para `.env` na raiz do frontend.
2. Mantenha `VITE_API_URL=http://localhost:3001` durante o desenvolvimento local.
3. No `.env` do backend, configure `CORS_ORIGIN=http://localhost:5173`.
4. Inicie primeiro o PostgreSQL e depois a API.
5. Na pasta do frontend, execute `npm install` (ou `pnpm install`, conforme seu gerenciador) e `npm run dev`.

O Vite está configurado para usar `http://localhost:5173`.

## Endpoints utilizados

- `GET /api/invoices?page=1&limit=100` — listagem paginada.
- `GET /api/invoices/:id` — consulta para edição.
- `POST /api/invoices` — cadastro.
- `PATCH /api/invoices/:id` — edição.
- `DELETE /api/invoices/:id` — exclusão.

A listagem espera `{ data: [], pagination: { totalPages } }`.

## Campos do formulário enviados

- `number`: número da nota.
- `customer`: destinatário/cliente.
- `company`: empresa selecionada no formulário.
- `amount`: valor numérico da nota.
- `issueDate`: data de emissão.
- `estimate`: previsão de entrega.
- `deliveredAt`: data de entrega, quando preenchida.
- `status`: `pending` ou `delivered` conforme a data de entrega.
- `notes`: observações.

## Ajuste necessário no backend

A tabela criada inicialmente não possui `company` e `amount`, embora o frontend atualizado tenha esses campos. Antes de testar cadastro/edição, aplique a migração SQL abaixo no PostgreSQL:

```sql
ALTER TABLE invoices
  ADD COLUMN IF NOT EXISTS company VARCHAR(120),
  ADD COLUMN IF NOT EXISTS amount NUMERIC(12,2);
```

Além disso, atualize no controller `invoice.controller.js`:

1. O schema Zod deve aceitar `company` (texto opcional de até 120 caracteres) e `amount` (número positivo opcional).
2. A constante `invoiceColumns` deve incluir `company` e `amount`.
3. O `INSERT` deve gravar essas duas colunas e receber os valores na mesma ordem dos placeholders.
4. O mapa de colunas do `PATCH` deve incluir `company: 'company'` e `amount: 'amount'`.

Exemplo para a validação Zod, considerando a função `optionalText` existente:

```js
company: optionalText(120),
amount: z.preprocess(
  (value) => value === '' || value === undefined || value === null ? null : Number(value),
  z.number().positive().nullable().optional()
),
```

No `INSERT`, acrescente `company` e `amount` junto dos demais campos. Não use `destination` para guardar a empresa nem `notes` para guardar o valor: são informações diferentes.

## Observações

- Não há mais dependência de `localStorage` para notas. O PostgreSQL passa a ser a fonte dos dados.
- A tela de listagem calcula os filtros e os cartões com base nas notas retornadas pela API.
- A transportadora continua opcional e aparece como “Não informada” até existir um campo de transportadora no formulário.
- Esta integração pressupõe que o backend atual tenha os endpoints e os nomes de campos documentados acima.

## Migração SQL pronta

O pacote de integração do SGFL deve ser aplicado sobre a API existente. O SQL `backend-patch/migrations/002_add_company_amount.sql` contém a alteração de banco necessária. Copie-o para `backend/src/database/migrations/002_add_company_amount.sql` e execute-o no banco. Se o `migrate.js` atual executar somente o arquivo `001`, será necessário acrescentar o arquivo `002` à lista de migrações ou executar o SQL pelo cliente PostgreSQL.
