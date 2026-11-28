// Dados iniciais do jogo (usados quando não há nada salvo, ou para preencher campos novos)
const defaults = {
    profile: {
        name: "Jogador",
        title: "Iniciante da Jornada",
        level: 1,
        xp: 0,
        nextLevelXp: 100,
        credits: 50, // Moeda para gastar na loja!
        streak: 1,
        completedCount: 0
    },
    skills: [
        { id: "dev", name: "Desenvolvimento", level: 1, xp: 15, nextLevelXp: 100 },
        { id: "focus", name: "Foco & Disciplina", level: 1, xp: 40, nextLevelXp: 100 }
    ],
    quests: [
        { id: 1, title: "Montar a estrutura do DAYZERO", xp: 35, skillId: "dev", done: false },
        { id: 2, title: "Estudar 30 min sem distrações", xp: 25, skillId: "focus", done: false }
    ],
    campaigns: [
        { id: 101, title: "Lançar o DAYZERO v1.0", skillId: "dev", progress: 40, completed: false },
        { id: 102, title: "Rotina de Foco Diário", skillId: "focus", progress: 20, completed: false }
    ],
    rewards: [
        { id: 201, title: "Assistir 1 episódio de série", cost: 30, icon: "📺" },
        { id: 202, title: "1 hora livre de videogame", cost: 60, icon: "🎮" },
        { id: 203, title: "Pedir um lanche especial", cost: 150, icon: "🍔" }
    ],
    // Dias da semana (0 = Dom, 1 = Seg ... 6 = Sáb)
    weeklyActivity: [false, true, true, false, false, false, false],
    history: [
        { date: "Hoje", text: "Iniciou a jornada no DAYZERO." }
    ]
};

// Lê o que foi salvo no navegador (ou null, se não houver nada)
const saved = JSON.parse(localStorage.getItem('dayzero_data') || 'null');

// Junta os dois: o que foi salvo vence, e o que faltar vem dos dados iniciais
const state = { ...defaults, ...saved };

function saveState() {
    localStorage.setItem('dayzero_data', JSON.stringify(state));
}