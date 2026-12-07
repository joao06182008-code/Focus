# 🚀 Focus — FocoLeve
 
> **Plataforma Web de Gestão de Estudos Antifadiga e Combate à Procrastinação**
 
O **Focus** é um app web instalável (PWA) que funciona **100% offline**, direto no navegador do celular ou do computador. Dentro do app ele aparece com o nome **FocoLeve**.
 
---
 
## 👥 Integrantes
 
| Nome | Matrícula |
|-------------------|-----------|
| Aldemir Luiz | 01903087 |
| Geovana Silva Medeiros | 01937520 |
| João Gabriel Araújo | 01904885 |
| Fabio Renan Gomes Lourenço da Silva | 01877026 |
| Leonardo Vila Bela  | 01895211 |
| João Gabriel da Silva Quirino | 01908927 |
| Nícolas de Almeida Galiza | 01893503 |
 
---
 
## 📌 Sobre o Projeto
 
O **Focus** é uma aplicação web desenvolvida como projeto acadêmico do curso de Ciência da Computação. O sistema foi projetado a partir de um estudo de caso real focado nas dores de estudantes universitários, como sobrecarga de tarefas, desgaste mental e procrastinação diária.
 
A ideia central é **diminuir a largada**: em vez de cobrar o estudante com alarmes soltos, cada lembrete já entrega uma introdução leve, um resumo enxuto e um primeiro micro-passo, e o app incentiva começar por apenas 2 minutos (a "regra dos 2 minutos").
 
Os dados de demonstração simulam um estudante de Engenharia Agrícola e Ambiental (2º período). Nome e curso podem ser editados na aba **Incentivo**.
 
---
 
## ✨ Principais Funcionalidades
 
O app tem quatro abas:
 
### 📅 Hoje
- Agenda de tarefas por disciplina, cada uma com **alarme leve** em horário próprio (ativar, desativar e testar).
- **Termômetro de energia** (Cansado, Normal, Disposto): o tempo estimado de cada tarefa se adapta. No modo Cansado ele cai para cerca de 35% (mínimo de 5 min) e no modo Disposto sobe 25%.
- Botão **"Me Destrava em 2 Min"** para quando o estudante trava na hora de começar.
- Cada tarefa traz uma introdução quebra-gelo, um resumo em 3 tópicos e o primeiro passo com zero atrito.
- Criação de tarefas com geração automática da introdução, do resumo e do micro-passo.
 
### ⚡ Destrava
- Cronômetro circular com três modos: **Ignição 2 min**, **Leve 10 min** e **Bloco 20 min**.
- Ao terminar, o estudante escolhe entre continuar por mais 10 minutos ou concluir a tarefa.
- Sons ambiente gerados no próprio navegador (**Foco Suave** e **Chuva**), sem arquivos de áudio.
- Guia em três passos: introdução, micro-passo e resumo na mão.
 
### ✨ Simplificar
- Cole o texto de uma apostila ou slide, ou digite só o assunto.
- O app gera título, introdução leve, resumo direto, conceitos-chave, micro-passos e uma **pergunta rápida de fixação** (flashcard).
- Mostra a redução de leitura e os minutos de desgaste poupados.
- Guarda os 15 resumos mais recentes e permite **transformar um resumo em tarefa com alarme**.
- Atalhos de teste com textos de exemplo e temas prontos.
 
### 🏆 Incentivo
- Perfil editável (nome e curso).
- Mensagens de incentivo que mudam conforme o nível de energia escolhido.
- Quatro indicadores: ofensiva, inércias vencidas, desgaste poupado e foco leve hoje.
- Cinco conquistas desbloqueáveis e histórico das pequenas vitórias recentes.
- Botão para restaurar os dados iniciais de demonstração.
 
### 🔔 Alarme de Ignição
Quando o horário de uma tarefa chega (e o app está aberto), toca um sinal suave e abre um modal com três saídas: começar 2 minutos, ler só o resumo ou adiar o lembrete em 10 minutos, sem culpa.
 
### Extras
Modo escuro, confete nas conquistas, moldura de celular na versão desktop (com botão para expandir) e funcionamento sem internet após o primeiro carregamento.
 
---
 
## 🧠 Como funciona o Simplificador (sem IA externa)
 
Tudo roda localmente, sem enviar texto para nenhum servidor. O motor está em `frontend/src/engine/offlineStudyEngine.ts` e segue três caminhos:
 
1. **Tema curto que bate com a base interna:** usa um conteúdo pré-escrito. A base cobre Topografia, Cálculo II, Ciência do Solo, Física & Hidrologia e Química Analítica.
2. **Tema curto fora da base:** monta um guia de partida genérico para começar sem travar.
3. **Texto longo colado:** faz um resumo **extrativo**. Pontua as frases por frequência de termos e marcadores didáticos, escolhe de 2 a 4 e extrai conceitos-chave a partir de definições do texto ou dos termos mais frequentes.
 
---
 
## 🛠️ Tecnologias Utilizadas
 
| Área | Tecnologias |
|------|-------------|
| Interface | React 18, TypeScript 5, CSS próprio (`src/index.css`) |
| Build | Vite 6 |
| Bibliotecas | `lucide-react` (ícones), `canvas-confetti` |
| Recursos do navegador | Web Audio API, Service Worker, Web App Manifest, `localStorage` |
| Deploy | GitHub Actions + GitHub Pages |
 
Os dados (tarefas, resumos, estatísticas, tema e nível de energia) ficam salvos no `localStorage` do dispositivo, na chave `focoleve_offline_v1`.
 
---
 
## 🚀 Como Executar o Projeto Localmente
 
### Pré-requisitos
- Node.js 18 ou superior (o CI usa Node 20)
 
### Passos
```bash
# 1. Clone o repositório
git clone https://github.com/joao06182008-code/Focus.git
 
# 2. Entre na pasta do frontend (o app inteiro está nela)
cd Focus/frontend
 
# 3. Instale as dependências
npm install
 
# 4. Rode em modo de desenvolvimento
npm run dev
```
 
Abra **http://localhost:5173/Focus/** no navegador. O caminho `/Focus/` é obrigatório, pois é o `base` configurado no `vite.config.ts` para funcionar no GitHub Pages.
 
O servidor de desenvolvimento também fica acessível na rede local. Para testar no celular, use `http://<IP-do-seu-computador>:5173/Focus/`.
 
### Scripts disponíveis
 
| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Verifica os tipos (`tsc -b`) e gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão de produção gerada pelo build |
 
> **Testando o modo offline e a instalação como app:** o Service Worker só é registrado na versão de produção. Rode `npm run build` e depois `npm run preview` para testar.
 
---
 
## ☁️ Deploy
 
O workflow `.github/workflows/deploy.yml` publica o app no **GitHub Pages** a cada push nas branches `main` e `FocoLeve` (ou manualmente, pela aba Actions). Ele instala as dependências, gera o build do `frontend`, cria um `404.html` de fallback e publica a pasta `frontend/dist`.
 
`https://joao06182008-code.github.io/Focus/`
 
---
 
## 📂 Estrutura do Repositório
 
```
Focus/
├── .github/workflows/deploy.yml     # build e deploy no GitHub Pages
├── backend/                         # reservado, ainda vazio
├── docs/                            # reservado, ainda vazio
└── frontend/                        # app FocoLeve (PWA)
    ├── public/                      # manifest, service worker e ícone
    └── src/
        ├── components/              # abas (Hoje, Destrava, Simplificar, Incentivo) e modais
        ├── data/initialData.ts      # tarefas, resumos, conquistas e mensagens de demonstração
        ├── engine/
        │   ├── audioEngine.ts       # sons de alarme, vitória e ambiente (Web Audio API)
        │   └── offlineStudyEngine.ts # motor de resumos offline
        ├── App.tsx                  # estado global, persistência e alarmes
        ├── types.ts                 # tipos compartilhados
        └── index.css                # estilos
```
 
---
 
## 📄 Licença
 
Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
 
