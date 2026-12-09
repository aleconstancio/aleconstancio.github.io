---
slug: esquema-como-contrato
lang: pt
title: O Esquema como Contrato em Migrações e Dados de Campo
summary: Migrar mais de cem bases legadas revela que inconsistência de dados raramente é erro de sintaxe: é ambiguidade institucional sem fronteira no banco.
date: 2026-12-06
axis: data
projects: [postgres-rls, probat]
note: Toda tabela sem restrição explícita delega integridade para a memória humana — e sistemas reais falham exatamente onde a exceção vira rotina.
tags: [sql, migração, dados, rls, modelagem]
linksTo: [fogo-moderno-interface-contrato, confianca-deterministica-probat]
---

Quando alguém pensa em migração de dados ou pipelines analíticos, costuma imaginar um trabalho mecânico: ler de uma origem, converter tipos e gravar em outro esquema. Na prática, esse é o último passo — e quase nunca o mais difícil.

Em bases reais acumuladas por anos, o esquema do banco conta a história política da operação. Campos opcionais que viraram obrigatórios por costume, códigos reaproveitados para exceções contábeis, títulos cancelados tratados como estorno em uma unidade e como exclusão lógica em outra. Antes de existir um problema de ETL, existe um problema de significado.

## O mito da tabela neutra

Nenhuma tabela é neutra. Toda coluna decide o que a organização aceita distinguir e o que ela prefere misturar.

Ao migrar mais de cem bases legadas de SQL Server clínico e fiscal, o padrão se repetia com regularidade quase clínica: o sistema antigo aceitava quase qualquer combinação de estado para não travar o atendimento de balcão, e o custo dessa flexibilidade aparecia anos depois na conciliação financeira. Quando uma migração tenta apenas copiar linhas sem explicitar regras de saneamento, ela transporta o conflito antigo para dentro da arquitetura nova.

A única saída confiável é transformar a etapa de T-SQL e reconciliação em um contrato legível antes do cutover:

- **O que é erro bloqueante:** divergência de saldo, chave órfã em documento fiscal ou duplicidade sem critério de desempate.
- **O que é normalização determinística:** formatos, enumerações herdadas e estados equivalentes mapeados por tabela explícita.
- **O que exige validação humana:** registros ambíguos onde apenas quem opera o negócio sabe qual fato prevalece.

## Validação na origem vs. limpeza no destino

O mesmo princípio vale para coleta de dados em campo e pipelines analíticos em nuvem. Quando um dado chega incompleto ou contraditório no BigQuery ou no dashboard operacional, a equipe de BI costuma criar remendos na camada de visualização para que o número "feche" na reunião.

Esse atalho destrói confiança aos poucos. Cada filtro improvisado em relatório cria duas verdades: o dado bruto que entrou e o dado maquiado que sobe para a diretoria.

Resolver na entrada — com protocolos claros de coleta, DAGs determinísticas no Airflow e falhas ruidosas quando um invariante quebra — custa desconforto imediato, mas preserva o ativo mais caro de qualquer área de dados: saber exatamente de onde veio cada número exibido.

## Isolamento não pode depender de disciplina

Em sistemas multi-tenant modernos em PostgreSQL, a mesma lição aparece na camada de segurança. Confiar que todo desenvolvedor lembrará de escrever `WHERE tenant_id = $1` em toda query nova não é arquitetura — é otimismo.

Usar `FORCE ROW LEVEL SECURITY` diretamente no motor do banco desloca a regra da intenção do código para o contrato do esquema. Mesmo que uma rota ou serviço falhe no filtro da aplicação, o banco recusa atravessar a fronteira do tenant. Somado a trilhas append-only por trigger e cifragem seletiva de PII, o esquema deixa de ser depósito passivo e passa a responder pelas garantias do sistema.

## Conclusão

Bons engenheiros de dados não escrevem apenas consultas rápidas. Eles descobrem onde a realidade operacional está contraditória, negociam uma definição única e gravam essa definição em restrições que o sistema não deixa violar em silêncio.
