<div align="center">

<img src="img/skyline.svg" alt="Skyline cyberpunk em pixel art do DAYZERO" width="100%">

# ◈ DAYZERO

### *Your life. Your quests. Your progression.*

Um app de progressão pessoal inspirado em RPGs, aplicado à vida real.
Transforme objetivos, projetos e hábitos em uma jornada que você consegue **ver, acompanhar e construir**.

![HTML5](https://img.shields.io/badge/HTML5-0b0f1a?style=for-the-badge&logo=html5&logoColor=E34F26)
![CSS3](https://img.shields.io/badge/CSS3-0b0f1a?style=for-the-badge&logo=css3&logoColor=1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-0b0f1a?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Status](https://img.shields.io/badge/status-em_desenvolvimento-8b5cf6?style=for-the-badge)

</div>

---

## 🎮 O que é o DAYZERO?

Não é só uma lista de tarefas com XP. O DAYZERO é um **sistema** em que você tem perfil, habilidades, missões, campanhas, loja de recompensas e um histórico de evolução, tudo integrado.

A estética mistura **fundos escuros profundos**, **neon sutil** (cyberpunk / lo-fi), **vidro translúcido** (glassmorphism) e **pixel art**, para fugir da cara de "aplicativo corporativo de produtividade".

## ✨ Funcionalidades

| Aba | O que faz |
|---|---|
| **Central** | Missões de hoje (criar, concluir, excluir) e campanhas em destaque |
| **Perfil** | Nível e XP, matriz de habilidades, consistência da semana e vitrine de conquistas *(em construção)* |
| **Campanhas** | Projetos de longo prazo ligados a uma habilidade, que avançam em etapas |
| **Loja** | Recompensas reais que você troca por créditos (CR), inclusive as criadas por você |
| **Histórico** | Log cronológico de campanhas, recompensas e eventos importantes |

### 🐱 Conheça o Oreo

O mascote do DAYZERO é um gatinho tuxedo de olhos verdes que mora numa xícara, desenhado pixel a pixel em SVG:

- os olhos **seguem o mouse**
- reage quando você passa o mouse ou clica nele
- **comemora** quando você conclui uma missão
- **dorme** quando você fica um tempo sem mexer em nada

## 🧠 Como funciona

- **Missões** dão XP para uma habilidade e para o perfil. Quando a barra enche, o nível sobe e o XP que sobrou continua contando.
- **Campanhas** avançam em etapas de 20%. Ao chegar em 100%, rendem um bônus de XP.
- **Loja:** resgatar uma recompensa gasta créditos, e se o saldo for insuficiente, o app avisa.
- **Persistência:** tudo é salvo no `localStorage` do navegador, então o progresso continua quando você fecha a página.

O app segue a ideia de que **os dados mandam e a tela é um reflexo deles**: as funções mudam o estado (`state`), salvam, e a interface é redesenhada a partir dele.

## 🗂️ Estrutura do projeto

```
DAYZERO/
├── index.html        # estrutura das 5 abas
├── css/
│   ├── style.css     # design system, layout e glassmorphism
│   └── extras.css    # pixel art, mascote e efeitos
├── js/
│   ├── state.js      # dados iniciais e persistência (localStorage)
│   ├── engine.js     # regras: XP, níveis, campanhas, loja
│   ├── ui.js         # desenha as telas a partir do estado
│   ├── app.js        # inicialização e navegação
│   └── extras.js     # Oreo, ícones pixel e reações ao mouse
└── img/
    └── skyline.svg   # cidade cyberpunk em pixel art
```

## 🚀 Como rodar

Não precisa instalar nada, porque é HTML, CSS e JavaScript puros.

1. Baixe ou clone este repositório.
2. Abra a pasta no **VS Code** e inicie com a extensão **Live Server**,
   ou simplesmente abra o `index.html` no navegador.

## 🛠️ Feito com

- **HTML5** para a estrutura
- **CSS3** (variáveis, grid, flexbox, `backdrop-filter`, animações com `steps()`)
- **JavaScript** puro (sem frameworks nem bibliotecas)
- **SVG** desenhado à mão para a skyline e o mascote
- Fontes: *Silkscreen*, *Share Tech Mono* e *Plus Jakarta Sans*

## 🔭 Ideias para os próximos passos

- [ ] Conquistas que desbloqueiam de verdade, a partir de regras
- [ ] Efeito de level up e XP flutuante
- [ ] Gráficos de evolução e estatísticas
- [ ] Mais habilidades e criação de habilidades personalizadas
- [ ] Publicar com GitHub Pages

---

<div align="center">

Feito com 💜 e muito neon por **Ella**

*Primeiro grande sistema web da autora.*

</div>
