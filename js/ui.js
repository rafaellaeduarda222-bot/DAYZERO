function renderAll() {
    renderQuests();
    renderProfile();
    renderCampaigns();
    renderFeaturedCampaigns();
    renderRewards();     // <-- Novo
    renderHistory();
}

// Atualiza o contador de créditos lá na barra superior
function renderHeaderCredits() {
    const navCredits = document.getElementById('nav-credits');
    if (navCredits) navCredits.textContent = state.profile.credits;
}

// Desenha os 7 dias da semana no Perfil
function renderWeekTracker() {
    const tracker = document.getElementById('week-tracker');
    if (!tracker) return;

    const days = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
    const today = new Date().getDay();
    tracker.innerHTML = '';

    days.forEach((dayName, index) => {
        const isActive = state.weeklyActivity[index];
        const isToday = index === today;
        
        tracker.innerHTML += `
            <div class="day-box ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}">
                <span class="day-name">${dayName}</span>
                <div class="day-dot"></div>
            </div>
        `;
    });
}

// Desenha os cards da Loja de Recompensas
function renderRewards() {
    renderHeaderCredits();
    renderWeekTracker();

    const grid = document.getElementById('rewards-grid');
    if (!grid) return;

    grid.innerHTML = '';

    state.rewards.forEach(item => {
        const canAfford = state.profile.credits >= item.cost;

        grid.innerHTML += `
            <div class="card reward-card">
                <div class="reward-icon">${item.icon}</div>
                <h3>${item.title}</h3>
                <div class="reward-footer">
                    <span class="reward-cost">◈ ${item.cost} CR</span>
                    <button class="redeem-btn ${canAfford ? '' : 'locked'}" onclick="redeemReward(${item.id})">
                        ${canAfford ? 'Resgatar' : 'Saldo Insuficiente'}
                    </button>
                </div>
            </div>
        `;
    });
}

function renderQuests() {
    const questList = document.getElementById('quest-list');
    if (!questList) return;

    questList.innerHTML = ''; // Limpa a lista antes de redesenhar

    state.quests.forEach(quest => {
        const li = document.createElement('li');
        li.className = `quest-item ${quest.done ? 'done' : ''}`;
        
        li.innerHTML = `
            <label class="quest-label">
                <input type="checkbox" ${quest.done ? 'checked' : ''} onchange="toggleQuest(${quest.id})">
                <span>${quest.title}</span>
            </label>
            <div class="quest-actions">
                <span class="quest-xp">+${quest.xp} XP</span>
                <button class="delete-btn" onclick="deleteQuest(${quest.id})" title="Excluir missão">×</button>
            </div>
        `;
        
        questList.appendChild(li);
    });
}

function renderProfile() {
    // Atualiza o Nível e as estatísticas na aba Perfil
    const levelBadge = document.querySelector('.level-badge');
    const statsValues = document.querySelectorAll('.stat-item strong');
    
    if (levelBadge) {
        // Formata com zero na frente se for menor que 10 (ex: LVL 01)
        const formattedLvl = String(state.profile.level).padStart(2, '0');
        levelBadge.textContent = `LVL ${formattedLvl}`;
    }

    if (statsValues.length >= 2) {
        statsValues[0].textContent = `${state.profile.streak} dias`;
        statsValues[1].textContent = state.profile.completedCount;
    }

    // Atualiza as barras de Habilidades
    const skillsContainer = document.querySelector('.skills-container');
    if (skillsContainer) {
        skillsContainer.innerHTML = '';

        state.skills.forEach(skill => {
            const percentage = (skill.xp / skill.nextLevelXp) * 100;
            
            skillsContainer.innerHTML += `
                <div class="skill-row">
                    <div class="skill-info">
                        <span>${skill.name}</span>
                        <span>LVL ${skill.level} (${skill.xp}/${skill.nextLevelXp} XP)</span>
                    </div>
                    <div class="xp-bar-bg">
                        <div class="xp-bar-fill" style="width: ${percentage}%;"></div>
                    </div>
                </div>
            `;
        });
    }
}

function renderAll() {
    renderQuests();
    renderProfile();
    renderCampaigns();
    renderHistory();
}

// ... (mantenha renderQuests e renderProfile aqui no meio) ...

function renderCampaigns() {
    const grid = document.getElementById('campaigns-grid');
    if (!grid) return;

    grid.innerHTML = '';

    state.campaigns.forEach(camp => {
        const skill = state.skills.find(s => s.id === camp.skillId);
        const skillName = skill ? skill.name : 'Geral';

        grid.innerHTML += `
            <div class="card">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="font-size: 0.8rem; color: #06B6D4;">${skillName}</span>
                    <span style="font-size: 0.8rem; font-weight: bold;">${camp.progress}%</span>
                </div>
                <h2>${camp.title}</h2>
                <div class="xp-bar-bg" style="margin: 16px 0;">
                    <div class="xp-bar-fill" style="width: ${camp.progress}%;"></div>
                </div>
                <button class="nav-btn" style="margin-left: 0; color: ${camp.completed ? '#10B981' : '#D946EF'};" 
                        onclick="advanceCampaign(${camp.id})" ${camp.completed ? 'disabled' : ''}>
                    ${camp.completed ? '✓ Campanha Finalizada' : '+ Registrar Avanço (+20%)'}
                </button>
            </div>
        `;
    });
}

function renderHistory() {
    const list = document.getElementById('history-list');
    if (!list) return;

    list.innerHTML = '';

    state.history.forEach(item => {
        list.innerHTML += `
            <li style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; gap: 16px;">
                <span style="color: #06B6D4; font-family: monospace;">[${item.date}]</span>
                <span>${item.text}</span>
            </li>
        `;
    });
}

function renderFeaturedCampaigns() {
    const container = document.getElementById('featured-campaigns-list');
    if (!container) return;

    container.innerHTML = '';

    // Pega apenas as campanhas que ainda não foram concluídas
    const activeCampaigns = state.campaigns.filter(c => !c.completed);

    if (activeCampaigns.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">Nenhuma campanha ativa no momento.</p>';
        return;
    }

    activeCampaigns.forEach(camp => {
        const skill = state.skills.find(s => s.id === camp.skillId);
        const skillName = skill ? skill.name : 'Geral';

        container.innerHTML += `
            <div class="featured-camp-item">
                <div class="featured-camp-header">
                    <span class="camp-tag">${skillName}</span>
                    <span class="camp-percent">${camp.progress}%</span>
                </div>
                <h3>${camp.title}</h3>
                <div class="xp-bar-bg" style="margin: 12px 0;">
                    <div class="xp-bar-fill" style="width: ${camp.progress}%;"></div>
                </div>
                <button class="advance-btn" onclick="advanceCampaign(${camp.id})">
                    + Avançar Etapa (+20%)
                </button>
            </div>
        `;
    });
}

