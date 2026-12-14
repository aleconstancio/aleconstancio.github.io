---
slug: esquema-como-contrato
lang: pt
title: O Esquema como Contrato Institucional
summary: Antes de existir um problema de ETL ou query lenta, todo banco de dados codifica disputas operacionais não resolvidas em tabelas permissivas demais.
date: 2026-12-06
axis: data
kind: note
maturity: stable
mocs: [contracts]
tags: [contracts, consistency, verifiability]
projects: [erp-migration, postgres-rls]
note: Toda tabela sem restrição explícita delega integridade para a memória humana — e sistemas reais falham exatamente onde a exceção vira rotina.
linksTo: [tempo-logico-falhas-parciais, fogo-moderno-interface-contrato, ontologias-grafos-significado]
---

Quando alguém pensa em migração de dados ou pipelines analíticos, costuma imaginar um trabalho mecânico: ler de uma origem, converter tipos e gravar em outro esquema. Na prática, esse é o último passo — e raramente o mais difícil.

Em bases reais acumuladas por anos, o esquema do banco conta a história política da operação. Campos opcionais que viraram obrigatórios por costume, códigos reaproveitados para exceções contábeis, títulos cancelados tratados como estorno em uma unidade e como exclusão lógica em outra. Antes de existir um problema de ETL, existe um problema de significado.

## O mito da tabela neutra

Nenhuma tabela é neutra. Toda coluna decide o que a organização aceita distinguir e o que ela prefere misturar.

Ao migrar mais de cem bases legadas de SQL Server clínico e fiscal, o padrão se repetia com regularidade quase clínica: o sistema antigo aceitava quase qualquer combinação de estado para não travar o atendimento de balcão, e o custo dessa flexibilidade aparecia anos depois na conciliação financeira. Quando uma migração tenta apenas copiar linhas sem explicitar regras de saneamento, ela transporta o conflito antigo para dentro da arquitetura nova.

A saída confiável é transformar a etapa de T-SQL e reconciliação em um contrato determinístico que falha fechado antes da virada:

```sql
-- Invariante pré-cutover: nenhum título liquidado pode existir
-- sem lastro financeiro ou com saldo divergente.
WITH ledger_check AS (
  SELECT
    i.invoice_id,
    i.net_amount,
    COALESCE(SUM(p.paid_amount), 0) AS total_paid
  FROM legacy.invoices AS i
  LEFT JOIN legacy.payments AS p
    ON p.invoice_id = i.invoice_id
   AND p.voided_at IS NULL
  WHERE i.status = 'SETTLED'
  GROUP BY i.invoice_id, i.net_amount
)
SELECT invoice_id, net_amount, total_paid
FROM ledger_check
WHERE ABS(net_amount - total_paid) > 0.01;
```

Se essa consulta retornar uma única linha, o processo para antes de escrever no destino. O erro deixa de ser silencioso.

## Triagem entre código, norma e operador

Nem toda inconsistência pode ser corrigida por script. Forçar uma heurística automática sobre um dado contábil ambíguo não limpa a base — apenas fabrica um erro novo com aparência de limpeza. Por isso, todo pipeline de saneamento precisa classificar cada anomalia em uma de três filas:

| Classe da anomalia | Exemplo real | Tratamento contratual |
| :--- | :--- | :--- |
| **Erro bloqueante** | Divergência de saldo, chave órfã em documento fiscal, duplicidade sem critério de desempate | Falha fechada pré-cutover; exige correção ou aceite explícito |
| **Normalização determinística** | Formatos heterogêneos, códigos legados mapeáveis 1:1 | Tabela explícita de mapeamento com trilha de linhagem |
| **Ambiguidade de domínio** | Mesmo CPF com dois históricos incompatíveis ou estorno parcial sem motivo | Fila de resolução humana antes da carga final |

## Validação na origem vs. maquiagem no destino

O mesmo princípio vale para coleta de dados em campo e pipelines analíticos em nuvem. Quando um dado chega incompleto ou contraditório no Data Warehouse ou no painel operacional, é comum criar remendos na camada de visualização para que o número "feche" na reunião.

Esse atalho destrói confiança aos poucos. Cada filtro improvisado em relatório cria duas verdades: o dado bruto que entrou e o dado maquiado que sobe para decisão.

Resolver na entrada — com protocolos claros de validação, DAGs idempotentes e falhas ruidosas quando um invariante quebra — custa desconforto imediato, mas preserva a linhagem do dado: saber exatamente de onde veio cada número exibido e qual regra o transformou.

## Isolamento não pode depender de disciplina

Em sistemas multi-tenant modernos em PostgreSQL, a mesma lição reaparece na fronteira entre clientes. Confiar que todo desenvolvedor lembrará de escrever `WHERE tenant_id = $1` em toda consulta nova não é arquitetura — é otimismo.

```sql
ALTER TABLE operational.records ENABLE ROW LEVEL SECURITY;
ALTER TABLE operational.records FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON operational.records
  USING (tenant_id = current_setting('app.current_tenant', true)::uuid)
  WITH CHECK (tenant_id = current_setting('app.current_tenant', true)::uuid);
```

Com `FORCE ROW LEVEL SECURITY`, a regra sai da intenção do código de aplicação e entra no contrato do motor do banco. Somado a triggers de auditoria append-only e cifragem seletiva de PII, o esquema deixa de ser depósito passivo e passa a responder pelas garantias do sistema.

## Conclusão

Bons engenheiros de dados não escrevem apenas consultas rápidas. Eles descobrem onde a realidade operacional está contraditória, negociam uma definição única e gravam essa definição em restrições que o sistema não deixa violar em silêncio.
