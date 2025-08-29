# 💬 Visualização de Sentimentos em Bolhas

Projeto desenvolvido como parte de um **desafio front-end**, com foco em **visualização interativa de dados** utilizando palavras-chave analisadas por sentimentos para a vaga de 
Desenvolvedor Front End da empresa Indecx.

Cada bolha representa uma palavra, com:
- **Tamanho proporcional** ao volume de menções.
- **Cor interna** dividida entre positivo, neutro e negativo (em porcentagem).
- **Tooltip interativo** com informações detalhadas ao passar o mouse.

---

## 🎯 Objetivo

Reproduzir uma visualização de dados em formato de "bolhas" que representa a **análise de sentimentos** de palavras-chave.  
Cada bolha é dimensionada dinamicamente com base no volume total de menções, e suas cores internas refletem a distribuição de sentimentos:  
🟢 positivo, 🟡 neutro, 🔴 negativo.

---

## 🛠️ Tecnologias utilizadas

**Frontend:**

- React 19
- TypeScript
- Tailwind CSS
- Vite

**Bibliotecas de destaque:**

- [**D3-Force**](https://github.com/d3/d3-force): para simular o posicionamento das bolhas com colisão e força centrípeta.
- [**Recharts**](https://recharts.org/en-US): para renderizar os gráficos de pizza dentro das bolhas.
- [**Framer Motion**](https://www.framer.com/motion/): animação contínua de cada bolha, criando movimento fluido.

---

## ▶️ Como rodar o projeto

**Pré-requisitos:**

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/)

1. **Clone o repositório:**

```bash
git clone https://github.com/MoisesBreno770/indecx-frontend-challenge
cd caminho-repositorio-pasta
````

2. **Instale as dependências:**

```bash
npm install
```

3. **Rode o projeto localmente:**

```bash
npm run dev
```

4. **Build para produção:**

```bash
npm run build
```

5. **Visualizar build:**

```bash
npm run preview
```
---

## 🌐 Demonstração

Acesse a versão publicada do projeto aqui:  
👉 **[Visualização de Sentimentos em Bolhas](https://moisesbreno770.github.io/indecx-frontend-challenge/)**

---

## 🗂️ Estrutura do projeto

```bash
src/
│
├── components/           # Componentes React (BubbleNode, Tooltip, SentimentBubbleChart)
├── constants/            # Cores e constantes reutilizáveis
├── data/                 # Arquivo JSON com os dados de sentimento
├── types/                # Tipos TypeScript (ex: SentimentItem, BubbleNode)
├── utils/                # Funções utilitárias (ex: sizeScale)
│
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

---

## 🧱 Arquitetura

* O projeto foi dividido em componentes reutilizáveis:

  * `BubbleNode.tsx`: representa cada bolha com gráfico de sentimento.
  * `Tooltip.tsx`: exibe os detalhes ao interagir com uma bolha.
  * `SentimentBubbleChart.tsx`: componente principal que renderiza o conjunto.
* Utilização de **types** fortemente tipados com TypeScript.
* Dados simulados carregados via JSON.

---

## ⚠️ Principais desafios enfrentados

* **Integração de D3 com React**: adaptar a simulação física do D3 (`forceSimulation`) com o ciclo de vida do React exigiu atenção, especialmente ao evitar rerenders desnecessários após a simulação.
* **Escalonamento das bolhas**: o uso da função `sizeScale` teve que considerar extremos para manter as bolhas com bom tamanho visual, mesmo com palavras com muitos ou poucos dados.
* **Alinhamento SVG e posicionamento de tooltip**: converter corretamente coordenadas SVG para a tela (`getScreenCTM()`) foi necessário para posicionar corretamente os tooltips na interface.

---

## 🚫 Otimizações

Neste projeto o foco foi entregar a visualização funcional e precisa. Não foram aplicadas otimizações de performance adicionais, mas isso pode ser feito futuramente com memoização ou canvas em vez de SVG, caso necessário.

---

## 📌 Possíveis melhorias futuras

* Filtro por sentimento
* Zoom e pan no gráfico
* Responsividade adaptada para mobile
* Integração com API real

---

## 📄 Licença

Este projeto foi desenvolvido exclusivamente para fins de avaliação técnica da empresa Indecx.

---

## ✨ Agradecimentos

Obrigado pela oportunidade de participar do desafio referente à vaga de Desenvolvedor Front End.
Fico à disposição para explicar decisões técnicas.

---

## 📬 Contato

Caso tenha dúvidas ou queira entrar em contato:

- **Desenvolvedor:** Moises Breno Santos de Carvalho
- **GitHub:** [https://github.com/MoisesBreno770](https://github.com/)
- **LinkedIn:** [https://br.linkedin.com/in/moises-breno-216740219](https://linkedin.com)  
- **E-mail:** moisesbreno7@gmail.com