// 1. Inicializar Ícones Lucide
lucide.createIcons();

// 2. Comportamento da Navbar ao rolar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Menu Mobile Toggle
const btnMobile = document.getElementById('mobile-menu-btn');
const menuMobile = document.getElementById('mobile-menu');

btnMobile.addEventListener('click', () => {
    menuMobile.classList.toggle('hidden');
    menuMobile.classList.toggle('flex');
});

// Fechar menu mobile ao clicar em um link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        menuMobile.classList.add('hidden');
        menuMobile.classList.remove('flex');
    });
});

// 4. Calculadora de IMC
const imcForm = document.getElementById('imc-form');
const resultValue = document.getElementById('result-value');
const resultText = document.getElementById('result-text');

imcForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (!weight || !height) {
        alert('Por favor, preencha peso e altura corretamente.');
        return;
    }

    // Conversão de altura (cm para m)
    const heightInMeters = height / 100;
    const imc = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    resultValue.innerText = imc;
    
    // Classificação
    if (imc < 18.5) {
        resultText.innerText = "Abaixo do peso. Vamos ganhar massa?";
        resultText.style.color = "#fbbf24"; // Amarelo
    } else if (imc < 24.9) {
        resultText.innerText = "Peso ideal. Mantenha o foco!";
        resultText.style.color = "#4ade80"; // Verde
    } else if (imc < 29.9) {
        resultText.innerText = "Sobrepeso. Hora de queimar calorias!";
        resultText.style.color = "#fbbf24"; 
    } else {
        resultText.innerText = "Obesidade. A saúde é prioridade, conte conosco!";
        resultText.style.color = "#f87171"; // Vermelho
    }
});

/* =========================================
   LÓGICA DO MODAL INTERATIVO
   ========================================= */

// Dados das Modalidades
const modalData = {
    'musculacao': {
        title: "Musculação Premium",
        desc: "Nossa área de musculação conta com 600m² e equipamentos importados da Hammer Strength e Life Fitness. Projetada para biomecânica perfeita, minimizando riscos de lesão e maximizando a hipertrofia.",
        img: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=800",
        benefits: [
            "Acompanhamento full-time dos instrutores",
            "Fichas de treino digitais via App",
            "Área de pesos livres com halteres até 50kg",
            "Ar-condicionado central de alta potência"
        ],
        intensity: 3 // Nível de 1 a 5
    },
    'cross': {
        title: "Cross Training",
        desc: "Um box oficial dentro da academia. Treinos de alta intensidade que misturam LPO (Levantamento de Peso Olímpico), ginástica e cardio. Ideal para quem busca condicionamento extremo e comunidade.",
        img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800",
        benefits: [
            "WODs (Treino do Dia) variados",
            "Coachs certificados Level 2",
            "Turmas reduzidas para melhor técnica",
            "Queima calórica de até 800kcal/aula"
        ],
        intensity: 5
    },
    'fitdance': {
        title: "FitDance & Pilates",
        desc: "Conexão corpo e mente ou pura diversão. O Pilates foca na estabilidade do core e flexibilidade, enquanto o FitDance traz as coreografias do momento para você suar se divertindo.",
        img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800",
        benefits: [
            "Melhora da postura e dores nas costas (Pilates)",
            "Coordenação motora e ritmo (FitDance)",
            "Sala com piso flutuante (anti-impacto)",
            "Ambiente descontraído e social"
        ],
        intensity: 2
    }
};

const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');

// Função para Abrir o Modal
function openModal(id) {
    const data = modalData[id];
    if(!data) return;

    // Preencher dados
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-desc').innerText = data.desc;
    document.getElementById('modal-img').src = data.img;

    // Preencher benefícios
    const benefitsList = document.getElementById('modal-benefits');
    benefitsList.innerHTML = ''; // Limpar anterior
    data.benefits.forEach(item => {
        const li = document.createElement('li');
        li.className = "flex items-center";
        li.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-brand mr-2"></i> ${item}`;
        benefitsList.appendChild(li);
    });

    // Preencher Intensidade (raios)
    const intensityContainer = document.getElementById('modal-intensity');
    intensityContainer.innerHTML = '';
    for(let i=0; i<5; i++) {
        const icon = document.createElement('i');
        icon.setAttribute('data-lucide', 'zap');
        // Se o índice for menor que a intensidade, pinta de amarelo, senão cinza
        icon.className = `w-5 h-5 ${i < data.intensity ? 'fill-brand text-brand' : 'text-zinc-700'}`;
        intensityContainer.appendChild(icon);
    }

    // Recarregar ícones inseridos dinamicamente
    lucide.createIcons();

    // Mostrar Modal com Animação
    modalOverlay.classList.remove('hidden');
    modalOverlay.classList.add('flex');
    
    // Pequeno delay para a transição de opacidade funcionar
    setTimeout(() => {
        modalOverlay.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
    }, 10);

    // Travar scroll do corpo
    document.body.style.overflow = 'hidden';
}

// Função para Fechar o Modal
function closeModal() {
    modalOverlay.classList.add('opacity-0');
    modalContent.classList.remove('scale-100');
    modalContent.classList.add('scale-95');

    setTimeout(() => {
        modalOverlay.classList.add('hidden');
        modalOverlay.classList.remove('flex');
        // Destravar scroll
        document.body.style.overflow = 'auto';
    }, 300); // Tempo igual ao duration-300 do CSS
}

// Fechar ao clicar fora do conteúdo
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});