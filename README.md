# Riffz — Frontend

Acervo de riffs curtos para estudar guitarra. Todo guitarrista tem uma lista de "riffs para treinar" espalhada em caderno, vídeo salvo e aba do navegador, e nunca sabe se está evoluindo. O Riffz junta tudo num lugar: cada riff tem tablatura, andamento, afinação e dicas, um metrônomo que marca na tablatura a nota que deve ser tocada, e uma página de treino onde você registra cada sessão de prática e acompanha o andamento que já alcançou.

Desenvolvido por **Pedro Martins Caires** como MVP da disciplina **Desenvolvimento Front-end Avançado** da Pós-Graduação em Desenvolvimento Full Stack da PUC-Rio.

![Página inicial do Riffz](docs/capturas/inicio.png)

---

## Funcionalidades

- **Acervo de 12 riffs originais** de rock, blues, metal, funk, acústico, reggae e pop, em três níveis
- **Busca** por nome, técnica ou estilo (sem diferenciar acentos) e **filtros** por estilo e nível, guardados na URL
- **Tablatura desenhada por componente** a partir dos dados do riff, com barras de compasso e nome das cordas (inclusive em Drop D)
- **Metrônomo** com clique sonoro, quatro LEDs de tempo, ajuste de 40 a 220 BPM e destaque da nota atual na tablatura
- **Meu treino**: lista de riffs em estudo, registro de sessões (BPM alcançado, minutos e observação), progresso em relação ao andamento alvo e histórico, tudo salvo no navegador
- **Riff do dia** e atalhos por estilo na página inicial
- Estados de carregando, vazio, erro e sucesso em todas as telas, tooltips explicativos e confirmação antes de remover
- Layout adaptado para celular, tablet e desktop

---

## Páginas e rotas

| Rota | Página | O que mostra |
|------|--------|--------------|
| `/` | Início | riff do dia, sugestões para começar, atalhos por estilo e busca |
| `/riffs` | Riffs | lista com busca e filtros (`?busca=`, `?estilo=`, `?nivel=`) |
| `/riffs/:id` | Detalhe do riff | tablatura, metrônomo, dicas e botões de treino |
| `/treino` | Meu treino | riffs em estudo, formulário de sessão e histórico |
| qualquer outra | 404 | aviso de página inexistente, com opção de voltar |

### Hooks de navegação usados

- `useParams` — lê o `:id` do riff em `DetalheRiff.jsx`
- `useNavigate` — leva a busca da Início para `/riffs`, volta na página 404 e abre o treino com o riff escolhido (`state`) em `DetalheRiff.jsx`
- `useLocation` — mostra o endereço inexistente na 404 e recebe o riff escolhido em `MeuTreino.jsx`
- `useSearchParams` — guarda busca e filtros na URL em `Riffs.jsx`

---

## Tecnologias

- [React 19](https://react.dev/) com componentes de função e hooks (`useState`, `useEffect`, `useRef`, `useContext` e o hook próprio `useMetronomo`)
- [React Router](https://reactrouter.com/) para as rotas
- [Vite](https://vite.dev/) como servidor de desenvolvimento e empacotador
- CSS puro com variáveis, flexbox e grid, um arquivo por componente
- [ESLint](https://eslint.org/) com as regras oficiais de hooks do React
- Web Audio API para o clique do metrônomo
- `localStorage` para guardar o treino
- Google Fonts: Barlow Condensed, Source Sans 3 e IBM Plex Mono

Não há back-end: as requisições são **simuladas**. O arquivo `src/servicos/riffs.js` lê o JSON `src/dados/riffs.json` e devolve os dados depois de um pequeno atraso, como se viessem de um servidor. O envio de uma sessão de treino é simulado do mesmo jeito em `src/servicos/treino.js`.

---

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22.22 ou superior (o npm vem junto)
- Git

### Passos

1. Clone o repositório:
   ```
   git clone https://github.com/pepemartins71/mvp-riffz-frontend.git
   ```

2. Entre na pasta do projeto:
   ```
   cd mvp-riffz-frontend
   ```

3. Instale as dependências:
   ```
   npm install
   ```

4. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```

5. Abra **http://localhost:5173** no navegador.

### Outros comandos

| Comando | O que faz |
|---------|-----------|
| `npm run build` | gera a versão de produção na pasta `dist/` |
| `npm run preview` | serve a versão de produção localmente para conferir |
| `npm run lint` | verifica o código com o ESLint, incluindo as regras de hooks do React |

---

## Estrutura de pastas

```
mvp-riffz-frontend/
├── docs/capturas/            # imagens deste README
├── public/                   # favicon
├── src/
│   ├── componentes/          # componentes reutilizáveis, cada um com seu .jsx e .css
│   │   ├── Aviso/
│   │   ├── Botao/
│   │   ├── BotaoTreino/
│   │   ├── Cabecalho/
│   │   ├── CampoBusca/
│   │   ├── Carregando/
│   │   ├── CartaoRiff/
│   │   ├── DialogoConfirmacao/
│   │   ├── FormularioSessao/
│   │   ├── ItemTreino/
│   │   ├── Layout/
│   │   ├── Metronomo/
│   │   ├── SeletorOpcoes/
│   │   ├── Tablatura/
│   │   └── Tooltip/
│   ├── contextos/            # TreinoContexto: estado do treino compartilhado entre páginas
│   ├── dados/                # riffs.json e rótulos de estilo e nível
│   ├── estilos/              # variáveis de cor e fonte e estilos globais
│   ├── hooks/                # useMetronomo
│   ├── paginas/              # Inicio, Riffs, DetalheRiff, MeuTreino e NaoEncontrada
│   ├── servicos/             # leitura do JSON e envio simulado
│   ├── utilitarios/          # funções de texto
│   ├── App.jsx               # definição das rotas
│   └── main.jsx              # ponto de entrada
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Componentes reutilizados

| Componente | Onde aparece |
|------------|--------------|
| `Cabecalho` | todas as páginas, pelo `Layout` |
| `Botao` | todas as páginas |
| `CartaoRiff` | Início e Riffs |
| `CampoBusca` | Início e Riffs |
| `Aviso` | Início, Riffs, Detalhe e Meu treino |
| `Carregando` | Início, Riffs, Detalhe e Meu treino |
| `Tooltip` | cartão de riff, Detalhe e Meu treino |
| `BotaoTreino` | cartão de riff e Detalhe |

---

## Capturas de tela

**Lista de riffs com filtro de nível**

![Lista de riffs](docs/capturas/riffs.png)

**Detalhe do riff com o metrônomo tocando**

![Detalhe do riff](docs/capturas/detalhe.png)

**Meu treino**

![Meu treino](docs/capturas/treino.png)

**No celular**

<img src="docs/capturas/celular.png" alt="Detalhe do riff no celular" width="320">
