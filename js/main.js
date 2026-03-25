// Sistema de Contador de Visitas
class VisitCounter {
    constructor() {
        this.storageKey = 'portfolio_visits';
        this.init();
    }

    init() {
        this.updateVisitCount();
        this.startRealTimeCounter();
    }

    updateVisitCount() {
        let visits = parseInt(localStorage.getItem(this.storageKey)) || 0;
        visits++;
        localStorage.setItem(this.storageKey, visits);
        this.animateCounter(visits);
    }

    animateCounter(targetValue) {
        const counter = document.getElementById('visitCount');
        const startValue = 0;
        const duration = 2000;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = Math.floor(startValue + (targetValue - startValue) * this.easeOutQuart(progress));
            counter.textContent = currentValue.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    startRealTimeCounter() {
        setInterval(() => {
            const visits = parseInt(localStorage.getItem(this.storageKey)) || 0;
            const increment = Math.floor(Math.random() * 3) + 1;
            const newVisits = visits + increment;
            localStorage.setItem(this.storageKey, newVisits);
            this.animateCounter(newVisits);
        }, 30000); // Atualiza a cada 30 segundos
    }
}

// Sistema de Gráficos
class ChartManager {
    constructor() {
        this.charts = {};
        this.init();
    }

    init() {
        this.createABCChart();
        this.createResultsCharts();
    }

    createABCChart() {
        const ctx = document.getElementById('abcChart');
        if (!ctx) return;

        this.charts.abc = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['A', 'B', 'C', 'D', 'E', 'F'],
                datasets: [{
                    label: 'Curva ABC',
                    data: [80, 50, 25, 15, 8, 2],
                    borderColor: '#C65D00',
                    backgroundColor: 'rgba(198, 93, 0, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createResultsCharts() {
        this.createDivergenciasChart();
        this.createComprasChart();
        this.createInvestimentoChart();
    }

    createDivergenciasChart() {
        const ctx = document.getElementById('divergenciasChart');
        if (!ctx) return;

        this.charts.divergencias = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Antes', 'Depois'],
                datasets: [{
                    label: 'Divergências (%)',
                    data: [35, 2],
                    backgroundColor: [
                        '#D2691E',
                        '#C65D00'
                    ],
                    borderRadius: 8,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 40
                    }
                }
            }
        });
    }

    createComprasChart() {
        const ctx = document.getElementById('comprasChart');
        if (!ctx) return;

        this.charts.compras = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Antecipação (dias)',
                    data: [5, 8, 12, 25, 45, 60],
                    backgroundColor: 'rgba(198, 93, 0, 0.8)',
                    borderRadius: 8,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    createInvestimentoChart() {
        const ctx = document.getElementById('investimentoChart');
        if (!ctx) return;

        this.charts.investimento = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Classe A', 'Classe B', 'Classe C'],
                datasets: [{
                    data: [70, 25, 5],
                    backgroundColor: [
                        '#C65D00',
                        '#D2691E',
                        '#E67E22'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }
}

// Sistema de Animações
class AnimationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupCardAnimations();
        this.setupFloatingElements();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observar elementos para animação
        document.querySelectorAll('.case-card, .result-card, .hero-stats').forEach(el => {
            observer.observe(el);
        });
    }

    setupCardAnimations() {
        const cards = document.querySelectorAll('.case-card');
        
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
            card.classList.add('fade-in-up');
        });
    }

    setupFloatingElements() {
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            shape.style.animationDelay = `${index * 2}s`;
        });
    }
}

// Sistema de Navegação
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScroll();
        this.setupActiveNavigation();
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const highlightNavigation = () => {
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };

        window.addEventListener('scroll', highlightNavigation);
        highlightNavigation(); // Chamar uma vez no carregamento
    }
}

// Função de Compartilhamento
function sharePortfolio() {
    if (navigator.share) {
        navigator.share({
            title: 'Luciano Paiva - Portfólio de Otimização de Processos',
            text: 'Conheça o trabalho de transformação de processos da Luciano Paiva',
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback para navegadores que não suportam Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            alert('Link do portfólio copiado para a área de transferência!');
        }).catch(() => {
            // Fallback final
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Link do portfólio copiado para a área de transferência!');
        });
    }
}

// Header Scroll Effect
class HeaderManager {
    constructor() {
        this.header = document.querySelector('.header');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.header.classList.add('scrolled');
            } else {
                this.header.classList.remove('scrolled');
            }
        });
    }
}

// Inicialização Principal
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos os sistemas
    new VisitCounter();
    new ChartManager();
    new AnimationManager();
    new NavigationManager();
    new HeaderManager();

    // Adicionar classes de animação aos cards
    document.querySelectorAll('.case-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });

    // Adicionar efeito de hover nos cards de resultados
    document.querySelectorAll('.result-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Adicionar efeito de brilho nos botões flutuantes
    document.querySelectorAll('.floating-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 8px 40px rgba(198, 93, 0, 0.4)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        });
    });
});

// Adicionar estilos CSS dinâmicos
const dynamicStyles = `
    .animate-in {
        animation: fadeInUp 0.8s ease-out both;
    }
    
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        animation: fadeInUp 0.8s ease-out both;
    }
    
    .header.scrolled {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    }
    
    .nav-link.active {
        color: var(--terracota);
        background: rgba(198, 93, 0, 0.1);
    }
    
    .nav-link.active::after {
        width: 80%;
    }
    
    @media (max-width: 768px) {
        .visit-counter {
            top: auto;
            bottom: 100px;
            right: 20px;
        }
        
        .floating-buttons {
            bottom: 20px;
            right: 20px;
        }
        
        .floating-btn {
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
        }
    }
`;

// Adicionar estilos dinâmicos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);