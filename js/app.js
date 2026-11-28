// Seleciona todos os botões da barra de navegação e todas as seções de conteúdo
const navButtons = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Adiciona um evento de clique em cada botão da navbar
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove a classe 'active' de todos os botões e conteúdos
        navButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(tab => tab.classList.remove('active'));

        // Adiciona a classe 'active' apenas no botão clicado
        button.classList.add('active');

        // Pega o valor do atributo 'data-target' do botão e mostra a seção correspondente
        const targetId = button.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.classList.add('active');
        }
    });
});

// Conecta o formulário de criar nova missão
const questForm = document.getElementById('quest-form');
if (questForm) {
    questForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que a página recarregue ao enviar
        
        const input = document.getElementById('quest-input');
        const skillSelect = document.getElementById('quest-skill');
        
        if (input.value.trim() !== '') {
            addQuest(input.value.trim(), skillSelect.value);
            input.value = ''; // Limpa o campo de texto
        }
    });
}

// Desenha a tela inicial assim que o site carrega
renderAll();

const campaignForm = document.getElementById('campaign-form');
if (campaignForm) {
    campaignForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('campaign-input');
        const skillSelect = document.getElementById('campaign-skill');
        
        if (input.value.trim() !== '') {
            addCampaign(input.value.trim(), skillSelect.value);
            input.value = '';
        }
    });
}

const rewardForm = document.getElementById('reward-form');
if (rewardForm) {
    rewardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('reward-input');
        const cost = document.getElementById('reward-cost');
        
        if (input.value.trim() !== '') {
            addReward(input.value.trim(), cost.value);
            input.value = '';
        }
    });
}