# Plano de produto e cronograma

**Acompanhamento das tarefas:** [Projeto PjNext no Linear](https://linear.app/myworkmateus/project/pjnext-plataforma-modular-de-gestao-42355f2e71a4) · [Plano e cronograma no Linear](https://linear.app/myworkmateus/document/plano-e-cronograma-do-produto-8f638651f3ef)

## Direção do produto

Construir uma plataforma modular de gestão para desenvolver como produto e vender a várias organizações. A visão de longo prazo pode incluir educação, saúde, financeiro e comercial. A estratégia é criar capacidades configuráveis e repetíveis entre clientes, sem transformar o produto em desenvolvimento sob encomenda para cada empresa. O primeiro lançamento deve focar um mercado prioritário; os demais setores entram por módulos depois.

**Módulo inicial: Relacionamento e Cadastros**

Ele organizará o ciclo de entrada e relacionamento com pessoas e organizações: cadastro, análise/aprovação, atribuição de responsável, registro de interações e visão operacional. No primeiro recorte, vamos consolidar o que já existe no PjNext em uma oferta que possa ser configurada e vendida para várias organizações; nomes e fluxos específicos de cada setor serão adicionados quando fizerem parte de uma oferta validada.

## O que já existe no repositório

- Cadastro público com validação de CPF/CNPJ, endereço e contato.
- Fila interna para aprovar ou reprovar cadastros e envio opcional de e-mail de decisão.
- Listagem e edição de clientes, contatos e endereços.
- Histórico de interações com tipos de tratativa e retorno, além de visualizações.
- Usuários, grupos e configuração de telas por grupo.
- Faturas simples com status pago/pendente e indicadores de faturamento.
- Autenticação, PostgreSQL, migrations e Prisma, embora a aplicação também use consultas por `@vercel/postgres`.

## Princípios para a evolução

1. Entregar um módulo utilizável antes de abrir novas frentes de produto.
2. Separar a base compartilhada (organização, usuários, pessoas, permissões e auditoria) dos módulos de cada setor.
3. Projetar desde cedo o isolamento por organização/cliente da plataforma (multi-tenant); cada organização só pode acessar seus próprios dados.
4. Preservar e migrar os dados existentes com migrations rastreáveis.
5. Validar permissões no servidor em cada operação, além de ocultar telas no menu.
6. Usar nomes neutros na base comum; permitir rótulos e fluxos específicos por setor quando isso agregar valor.

## Cronograma inicial

Estimativa para uma pessoa desenvolvendo em dedicação parcial. As semanas são relativas ao início do trabalho e devem ser recalibradas após cada etapa. Etapas de produto e arquitetura precedem a expansão para novos módulos.

| Etapa | Período estimado | Atividades | Entrega / critério de conclusão |
|---|---:|---|---|
| 0. Estratégia de produto e mercado | Semana 1 | Escolher mercado inicial e perfil de comprador; mapear problema, alternativas e sinais de compra; definir proposta de valor, posicionamento, oferta MVP, hipótese comercial e metas de lançamento. Conversas com compradores podem validar as hipóteses, sem tornar o projeto um desenvolvimento sob encomenda. | Segmento prioritário, comprador ideal, proposta de valor, oferta vendável e hipótese comercial definidos. |
| 1. Auditoria e estabilização | Semanas 2–3 | Catalogar telas, ações, tabelas e migrations; identificar fluxos quebrados e dados duplicados; revisar autenticação, permissões e validação no servidor; escolher estratégia única de acesso ao banco; definir backup e ambiente de demonstração. | Inventário técnico, riscos priorizados e aplicação reproduzível em ambiente de desenvolvimento com dados de demonstração. |
| 2. Fundação da plataforma | Semanas 4–6 | Definir entidade Organização/Conta; associar usuários e registros existentes à organização inicial; adicionar isolamento de dados por organização; definir papéis e permissões por módulo/ação; criar trilha de auditoria para mudanças importantes; organizar navegação por módulos. | Base pronta para mais de uma organização, com acesso isolado e permissões verificadas no servidor. |
| 3. Módulo Relacionamento e Cadastros | Semanas 7–10 | Consolidar cadastro de pessoa e organização; modelar contatos e responsáveis; finalizar análise de cadastro com estados e histórico; organizar interações por responsável, categoria, data e próxima ação; construir pesquisa, filtros e painel operacional; revisar mensagens e acessibilidade dos formulários. | Fluxo completo: cadastrar → analisar → aprovar/reprovar → atribuir responsável → registrar e acompanhar interações. |
| 4. Validação da oferta | Semanas 11–12 | Preparar ambiente de demonstração; executar cenários de ponta a ponta; apresentar a oferta a organizações potenciais; registrar entendimento, objeções e sinais de adoção/compra; ajustar o backlog. | Oferta demonstrável, evidências de aderência ao problema e lista priorizada de ajustes de produto e comerciais. |
| 5. Primeiro módulo vertical | Após o piloto | Selecionar o setor com maior evidência de demanda. Para educação: inscrições, alunos/responsáveis e matrículas. Para saúde: pacientes, contatos e atendimentos, com revisão específica de privacidade. Para comercial: leads, oportunidades e propostas. | Um fluxo vertical é entregue como módulo conectado à base comum, sem misturar suas regras com o núcleo compartilhado. |
| 6. Expansão por módulos | Contínuo, por ciclos | Planejar e entregar módulos financeiros, acadêmicos, clínicos ou comerciais segundo demanda; adicionar integrações, relatórios e automações após validar os processos centrais. | Cada módulo tem público, problema, permissões, dados, critérios de aceite e plano de suporte definidos. |

## Guia de execução do item 0: estratégia de produto e mercado

### Objetivo

Sair desta etapa com uma primeira oferta que tenha comprador, problema claro e limites de produto definidos. O objetivo é criar um produto configurável e repetível para vender a várias organizações. Conversas ou demonstrações com compradores servem para validar hipóteses; não são o resultado final nem significam aceitar desenvolvimento exclusivo para cada empresa.

### Passo 1 — escolher o mercado de entrada

Compare primeiro dois candidatos próximos ao que já existe:

- **Educação privada e cursos:** inscrições, cadastro de alunos/responsáveis e acompanhamento até a matrícula. Você tem experiência no domínio.
- **Comercial B2B:** cadastro/aprovação de clientes e histórico de relacionamento. É o fluxo mais próximo do código atual.

Saúde e financeiro podem ser avaliados como expansões ou candidatos alternativos. Não escolher apenas pelo tamanho aparente do setor: considerar acesso aos compradores, complexidade de implantação e aderência ao módulo atual.

Pontue cada candidato de 1 a 5 com estes pesos iniciais (ajustáveis):

| Critério | Peso | Pergunta |
|---|---:|---|
| Aderência ao que já existe | 20% | Quanto do primeiro módulo podemos reaproveitar? |
| Gravidade e frequência do problema | 20% | O problema é frequente e causa perda de tempo, receita ou controle? |
| Repetibilidade da oferta | 15% | Muitas organizações parecidas teriam a mesma necessidade? |
| Acesso a comprador e canal | 15% | Conseguimos chegar a quem decide e apresentar a solução? |
| Capacidade/disposição de compra | 15% | Existe orçamento e motivo para pagar por uma solução? |
| Diferenciação | 10% | Há uma razão clara para escolher esta oferta sobre as alternativas? |
| Simplicidade operacional | 5% | É simples implantar, vender e atender? Nota maior significa mais simples. |

**Saída:** um mercado prioritário, tipo/porte de organização, comprador econômico, usuário principal e um caso de uso inicial. Minha hipótese de partida é comparar educação privada/cursos com comercial B2B; ainda não é uma decisão final.

### Passo 2 — descobrir o problema pelo qual pagariam

Para o mercado escolhido, mapear como o processo é feito hoje, quais ferramentas ou alternativas são usadas, onde ocorrem falhas e quem sente o impacto. Identificar o gatilho que leva à busca de solução, quem aprova a compra e quais sinais indicam intenção real de adoção. Pesquisa documental, demonstração e conversas curtas podem ajudar a validar isso.

**Saída:** problema prioritário, alternativa atual, impacto, processo de compra e evidências ou hipóteses ainda não confirmadas.

### Passo 3 — definir posicionamento e proposta de valor

Responder em uma ou duas frases: para quem é, que problema resolve, qual resultado oferece e por que a oferta é uma opção melhor. A mensagem precisa descrever capacidades que existam ou estejam claramente no escopo, sem prometer um ERP completo no primeiro lançamento.

**Saída:** proposta de valor, comprador-alvo e diferencial repetível entre clientes.

### Passo 4 — fechar os limites do MVP vendável

Decidir o que entra na primeira oferta de Relacionamento e Cadastros, quais ajustes podem ser configuração e o que fica para módulos futuros. Planejar requisitos mínimos de implantação, segurança, isolamento dos dados, demonstração e suporte. Tratar pedidos exclusivos de um comprador como evidência para avaliar, não como compromisso automático.

**Saída:** lista de capacidades incluídas, exclusões explícitas, critérios de aceite e limites de customização.

### Passo 5 — formular a hipótese comercial e os critérios de decisão

Definir hipóteses de cobrança (por organização, usuários, módulos, implantação ou combinação), caminho para chegar aos primeiros compradores e métricas de lançamento. Não fixar preço final antes de entender valor, custo de implantação e alternativas do comprador. Definir quais sinais justificam continuar, ajustar a oferta ou trocar o mercado inicial.

**Saída:** hipótese de receita/empacotamento, canal inicial, metas e critérios de continuar ou rever a estratégia.

## Backlog inicial do primeiro módulo

### Produto e experiência

- [ ] Escolher mercado inicial e perfil de cliente ideal.
- [ ] Mapear dores, alternativas, processo de compra e sinais de disposição para comprar.
- [ ] Definir proposta de valor e posicionamento comercial.
- [ ] Definir oferta, limites e critérios do MVP vendável e repetível entre clientes.
- [ ] Definir hipótese comercial, empacotamento inicial e metas de lançamento.

### Plataforma e dados

- [ ] Criar modelo de organização/conta e planejar a associação dos registros existentes.
- [ ] Definir limites de isolamento por organização nas consultas e ações do servidor.
- [ ] Revisar estratégia de acesso ao PostgreSQL (Prisma e `@vercel/postgres`).
- [ ] Padronizar migrations, seeds e fluxo de backup/restauração.
- [ ] Criar auditoria para decisões de cadastro, mudanças de responsável e alterações de dados.
- [ ] Revisar papéis e permissões no servidor para cada ação sensível.

### Relacionamento e Cadastros

- [ ] Generalizar o modelo atual de cliente para pessoa/organização, preservando CPF/CNPJ quando aplicável.
- [ ] Permitir mais de um contato e responsável sem duplicar registros por junções.
- [ ] Registrar autor, data, categoria e resultado de cada interação.
- [ ] Permitir atribuir responsável e definir próxima ação/data de retorno.
- [ ] Adicionar pesquisa e filtros por estado, responsável, período e tipo de cadastro.
- [ ] Melhorar visão de fila de análise e detalhes completos do cadastro.
- [ ] Rever notificações de decisão e registrar o resultado do envio.

### Qualidade e operação

- [ ] Definir cenários de aceite para cadastro, aprovação, permissões e isolamento entre organizações.
- [ ] Preparar ambiente de demonstração e conjunto de dados fictícios.
- [ ] Documentar configuração, implantação, variáveis de ambiente e recuperação de dados.
- [ ] Fazer revisão de segurança e privacidade adequada aos dados coletados.
- [ ] Registrar objeções e sinais de compra e atualizar prioridades do produto.

## Próximas decisões de produto

1. Qual mercado oferece o melhor ponto de entrada para a primeira oferta vendável?
2. O produto começa atendendo uma organização por instalação ou várias organizações na mesma plataforma?
3. Qual modelo comercial e de implantação faz sentido para o comprador inicial?

Essas decisões refinam o escopo; não impedem a consolidação inicial de cadastros, análise e relacionamento.
