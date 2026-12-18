# LojaQA – Automação de Testes e Inteligência Artificial aplicada a QA

Projeto desenvolvido para aplicar conhecimentos de **Quality Assurance (QA), automação de testes e Inteligência Artificial**, utilizando Playwright, TypeScript, Node.js, Machine Learning, LLMs e RAG.

O projeto reúne atividades práticas de automação de testes de uma plataforma de e-commerce e estudos sobre a aplicação de Inteligência Artificial no processo de qualidade de software.

## Tecnologias utilizadas

### Automação de testes
- Node.js
- TypeScript
- Playwright
- Dotenv
- Git e GitHub

### Inteligência Artificial e QA
- Python
- Machine Learning (ML)
- Análise de dados e métricas
- Large Language Models (LLMs)
- Retrieval-Augmented Generation (RAG)
- Avaliação de respostas com Agente Juiz

## Estrutura do projeto

```text
lojaqa-automacao-banca/
│
├── desafio-mercado/
│   ├── playwright.desafio.config.ts
│   ├── wiki-api.spec.ts
│   └── wikipedia-site.spec.ts
│
├── fixtures/
├── pages/
│
├── notebooks/
│   ├── Dia1_ML_para_QA_Dados_e_Metricas.ipynb
│   ├── Cópia_de_Dia2_Testando_LLMs_e_RAG_de_QA.ipynb
│   └── Dia3_Avaliacao_RAG_Agente_Juiz_e_Relatorio.ipynb
│
├── tests/
│   ├── api/
│   └── e2e/
│
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Atividades de Inteligência Artificial aplicadas a QA

Os notebooks estão organizados em três etapas de aprendizado:

### Dia 1 – Machine Learning para QA: Dados e Métricas

- Aplicação de conceitos de Machine Learning no contexto de QA.
- Análise de dados e identificação do tipo de problema.
- Utilização de features para treinamento de modelos.
- Avaliação de desempenho por meio de métricas, incluindo Precision, Recall e F1-Score.
- Análise da confiabilidade dos modelos para utilização em produção.

### Dia 2 – Testando LLMs e RAG de QA

- Exploração de Large Language Models (LLMs).
- Introdução ao conceito de Retrieval-Augmented Generation (RAG).
- Experimentação de aplicações de IA voltadas para Quality Assurance.
- Análise das respostas e do comportamento dos modelos.

### Dia 3 – Avaliação RAG: Agente Juiz e Relatório

- Avaliação da qualidade das respostas geradas por sistemas RAG.
- Aplicação do conceito de Agente Juiz.
- Análise de critérios de avaliação das respostas.
- Organização dos resultados e elaboração de relatório.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/Gustavodev856/lojaqa-automacao-banca.git
```

Entre na pasta:

```bash
cd lojaqa-automacao-banca
```

Instale as dependências:

```bash
npm ci
```

Instale o navegador Chromium:

```bash
npx playwright install chromium
```

## Configuração das variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

Preencha as variáveis necessárias:

```env
API_BASE_URL=
UI_URL=
SELLER_EMAIL=
SELLER_PASSWORD=
```

**Importante:** nunca compartilhe credenciais reais no GitHub.

## Execução dos testes

Executar todos os testes:

```bash
npm test
```

Executar testes E2E:

```bash
npm run test:e2e
```

Executar testes de API:

```bash
npm run test:api
```

Executar desafio de mercado – Site:

```bash
npm run test:desafio:site
```

Executar desafio de mercado – API:

```bash
npm run test:desafio:api
```

## Execução dos notebooks

Os notebooks estão disponíveis na pasta `notebooks/`.

Para visualizar e executar os arquivos, utilize o Google Colab ou Jupyter Notebook.

1. Acesse a pasta `notebooks/` no repositório.
2. Abra o notebook desejado.
3. Selecione a opção de abrir no Google Colab ou faça o download do arquivo.
4. Execute as células conforme as instruções de cada atividade.

## Objetivo do projeto

Consolidar conhecimentos em Quality Assurance, automação de testes e Inteligência Artificial, explorando diferentes abordagens para melhorar a validação de software, a análise de dados e a avaliação de sistemas inteligentes.

## Autor

**Gustavo Vasconcelos**

GitHub: [Gustavodev856](https://github.com/Gustavodev856)

Repositório: [lojaqa-automacao-banca](https://github.com/Gustavodev856/lojaqa-automacao-banca)
