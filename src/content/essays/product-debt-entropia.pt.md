---
slug: product-debt-entropia
lang: pt
title: Product Debt e Entropia em Sistemas Vivos
summary: Dívida técnica atrasa a entrega de código; product debt — funcionalidades de baixo valor que impõem atrito contínuo à engenharia e ao usuário — corrói o sistema inteiro.
date: 2026-12-10
axis: software
kind: anatomy
maturity: stable
mocs: [governance]
tags: [entropy, contracts]
projects: []
note: Código morto é barato de apagar; caro é o código vivo de uma feature inútil que continua exigindo migrações, permissões, suporte e carga cognitiva do time.
linksTo: [esquema-como-contrato, tempo-logico-falhas-parciais, codigo-juridico-governanca-comuns]
---

Quase toda equipe de engenharia conhece o conceito de *dívida técnica*: atalhos de código, testes ausentes ou acoplamentos que cobram juros compostos em cada alteração futura. Existe, porém, uma dívida mais silenciosa e mais destrutiva, raramente medida em ferramentas de qualidade: **product debt**.

*Product debt* é o acúmulo de funcionalidades, fluxos paralelos e exceções comerciais que entregam valor marginal (ou negativo) para os clientes, mas continuam impondo custo operacional permanente sobre a engenharia, o banco de dados e o suporte.

## Por que *product debt* custa mais que código feio

Um trecho de código mal escrito em um módulo isolado tem raio de explosão contido. Já uma funcionalidade desnecessária que entrou no produto traz consigo ramificações em todo o sistema:

- **Entropia no esquema de dados:** colunas opcionais, flags booleanas (`is_legacy_mode`, `skip_validation_for_vip`) e estados especiais que enfraquecem invariantes relacionais.
- **Multiplicação de superfície de testes e segurança:** cada política de acesso, migração e deploy precisa continuar preservando compatibilidade com telas que quase ninguém abre.
- **Fricção cognitiva para o usuário e para o time:** novos engenheiros e novos clientes gastam energia tentando entender exceções históricas que não fazem mais sentido no domínio atual.

Muitas vezes, projetos grandes de "refatoração técnica" só revelam que o problema não era a linguagem nem o framework — era o fato de a equipe estar sustentando cinco produtos zumbis dentro de um único repositório.

## Diagnóstico: os sinais clínicos no código

Diferente de *tech debt*, *product debt* costuma se esconder atrás de argumentos como *"vai que algum cliente ainda usa"*. Na prática, os sinais aparecem rápido quando cruzamos telemetria real com custo de manutenção:

| Quadrante | Uso / Receita | Custo de Manutenção | Ação recomendada |
| :--- | :--- | :--- | :--- |
| **Núcleo vital** | Alto | Alto ou médio | Investir, simplificar fluxo, proteger com testes |
| **Alavanca limpa** | Alto | Baixo | Preservar intacto; evitar complexidade acidental |
| **Exceção tolerada** | Baixo | Baixo | Isolar por fronteira clara; revisar semestralmente |
| **Product debt puro** | Baixo / nulo | Alto (toca schema, auth, fila) | **Descontinuar com protocolo explícito** |

Frases como *"esse relatório está quebrado há oito meses e ninguém abriu chamado"* ou *"precisamos manter essa tela só por causa de um contrato de 2022"* são sintomas clássicos de dívida de produto não cobrada.

## Protocolo seguro de poda em produção

Pagar *product debt* exige mais coragem organizacional do que habilidade técnica, porque envolve comunicar clientes e encerrar promessas antigas. Na camada de engenharia, a remoção segura segue quatro passos determinísticos:

1. **Instrumentação antes da opinião:** medir uso real por rota, endpoint e tabela por 30 a 90 dias antes de discutir com stakeholders. Dados de produção vencem memória afetiva de roadmap.
2. **Congelamento explícito (*deprecation notice*):** parar de aceitar novas configurações na feature condenada e oferecer caminho determinístico de exportação ou migração para o fluxo principal.
3. **Tombstone de leitura antes do `DROP`:** desativar escrita primeiro mantendo consulta histórica por janela definida; só remover tabelas e colunas depois de validar que zero processos críticos dependem delas.
4. **Simplificação em cascata:** aproveitar a remoção para eliminar feature flags órfãs, simplificar políticas de acesso e restaurar restrições `NOT NULL` ou `CHECK` que haviam sido relaxadas por causa da exceção.

## Conclusão

Manter um sistema saudável não é apenas saber adicionar funcionalidades com velocidade. É saber proteger a clareza do modelo de domínio contra o acúmulo entrópico de exceções que perderam propósito. Todo `DELETE` bem negociado de produto devolve velocidade real ao que realmente importa.
