// Adiciona uma nova missão na lista
function addQuest(title, skillId) {
    const newQuest = {
        id: Date.now(), // Gera um número único baseado na hora atual
        title: title,
        xp: 25,
        skillId: skillId,
        done: false
    };
    state.quests.push(newQuest);
    saveState();
    renderAll();
}

// Alterna o estado da missão (conclui ou desmarca) e ajusta o XP
function toggleQuest(questId) {
    const quest = state.quests.find(q => q.id === questId);
    if (!quest) return;

    state.profile.credits += quest.xp; // Ganha créditos iguais ao XP da missão
const todayIndex = new Date().getDay(); // Pega o dia da semana atual (0 a 6)
state.weeklyActivity[todayIndex] = true; // Marca hoje como dia ativo!

state.profile.credits = Math.max(0, state.profile.credits - quest.xp);

    // Se a missão JÁ estava feita e o usuário desmarcou
    if (quest.done) {
        quest.done = false;
        state.profile.completedCount = Math.max(0, state.profile.completedCount - 1);

        // Remove o XP da habilidade
        const skill = state.skills.find(s => s.id === quest.skillId);
        if (skill) {
            skill.xp = Math.max(0, skill.xp - quest.xp);
        }

        // Remove o XP do perfil geral
        state.profile.xp = Math.max(0, state.profile.xp - quest.xp);
    } 
    // Se a missão NÃO estava feita e o usuário marcou
    else {
        quest.done = true;
        state.profile.completedCount++;

        // Soma XP na habilidade
        const skill = state.skills.find(s => s.id === quest.skillId);
        if (skill) {
            skill.xp += quest.xp;
            if (skill.xp >= skill.nextLevelXp) {
                skill.level++;
                skill.xp -= skill.nextLevelXp;
            }
        }

        // Soma XP no Perfil Geral
        state.profile.xp += quest.xp;
        if (state.profile.xp >= state.profile.nextLevelXp) {
            state.profile.level++;
            state.profile.xp -= state.profile.nextLevelXp;
        }
    }

    saveState();
    renderAll();
}

// Exclui uma missão permanentemente da lista
function deleteQuest(questId) {
    state.quests = state.quests.filter(q => q.id !== questId);
    saveState();
    renderAll();
}

// Grava uma mensagem automática no Histórico (Log)
function addLog(message) {
    const now = new Date();
    const timeString = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const dateString = now.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

    // Adiciona no topo da lista (unshift coloca em primeiro)
    state.history.unshift({
        date: `${dateString} às ${timeString}`,
        text: message
    });
}

// Cria uma nova campanha
function addCampaign(title, skillId) {
    const newCampaign = {
        id: Date.now(),
        title: title,
        skillId: skillId,
        progress: 0,
        completed: false
    };
    state.campaigns.push(newCampaign);
    addLog(`Nova campanha iniciada: "${title}"`);
    saveState();
    renderAll();
}

// Avança o progresso de uma campanha em +20%
function advanceCampaign(campaignId) {
    const camp = state.campaigns.find(c => c.id === campaignId);
    if (!camp || camp.completed) return;

    camp.progress += 20;

    if (camp.progress >= 100) {
        camp.progress = 100;
        camp.completed = true;
        
        // Dá bônus de +100 XP no perfil ao finalizar a campanha
        state.profile.xp += 100;
        if (state.profile.xp >= state.profile.nextLevelXp) {
            state.profile.level++;
            state.profile.xp -= state.profile.nextLevelXp;
        }
        addLog(`🏆 CAMPANHA CONCLUÍDA: "${camp.title}" (+100 XP de bônus!)`);
    } else {
        addLog(`Avançou na campanha "${camp.title}" (${camp.progress}%)`);
    }

    saveState();
    renderAll();
}

// Adiciona uma nova recompensa na loja
function addReward(title, cost) {
    state.rewards.push({
        id: Date.now(),
        title: title,
        cost: Number(cost),
        icon: "🎁"
    });
    saveState();
    renderAll();
}

// Resgata (compra) uma recompensa usando Créditos
function redeemReward(rewardId) {
    const reward = state.rewards.find(r => r.id === rewardId);
    if (!reward) return;

    if (state.profile.credits < reward.cost) {
        alert("Créditos insuficientes! Complete mais missões para resgatar esta recompensa.");
        return;
    }

    state.profile.credits -= reward.cost;
    addLog(`🛒 Resgatou recompensa: "${reward.title}" (-${reward.cost} CR)`);
    saveState();
    renderAll();
}