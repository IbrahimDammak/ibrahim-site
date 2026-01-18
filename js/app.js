/**
 * IBRAHIM DAMMAK - PORTFOLIO
 * Simplified JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initActiveLinks();
    
    if (document.getElementById('quiz-form')) {
        initQuiz();
    }
    
    if (document.getElementById('contact-form')) {
        initContactForm();
    }
});

// Mobile Navigation
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (!navToggle || !mainNav) return;
    
    navToggle.addEventListener('click', function() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('active');
    });
    
    // Close nav when clicking a link
    mainNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navToggle.setAttribute('aria-expanded', 'false');
            mainNav.classList.remove('active');
        });
    });
}

// Highlight current page in nav
function initActiveLinks() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Quiz Data
const quizQuestions = [
    {
        question: "Que signifie HTML ?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
        correct: 0,
        explanation: "HTML signifie 'HyperText Markup Language'. C'est le langage standard pour créer des pages web."
    },
    {
        question: "Quel est le sélecteur CSS pour cibler un élément par son ID ?",
        options: [".nomId", "#nomId", "*nomId", "@nomId"],
        correct: 1,
        explanation: "En CSS, le symbole # est utilisé pour sélectionner un élément par son ID."
    },
    {
        question: "Quelle propriété CSS change la couleur du texte ?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2,
        explanation: "La propriété 'color' en CSS définit la couleur du texte."
    },
    {
        question: "Comment déclare-t-on une variable en JavaScript (ES6) ?",
        options: ["var x = 5;", "variable x = 5;", "let x = 5;", "v x = 5;"],
        correct: 2,
        explanation: "En ES6, on utilise 'let' pour déclarer des variables ou 'const' pour des constantes."
    },
    {
        question: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
        options: ["push()", "append()", "add()", "insert()"],
        correct: 0,
        explanation: "La méthode push() ajoute un ou plusieurs éléments à la fin d'un tableau."
    },
    {
        question: "Que fait la propriété CSS 'display: flex' ?",
        options: ["Rend l'élément invisible", "Active le mode flexbox", "Fixe l'élément en position absolue", "Ajoute une animation"],
        correct: 1,
        explanation: "display: flex active le modèle de boîte flexbox pour la mise en page."
    },
    {
        question: "Quelle est la syntaxe d'une fonction fléchée ?",
        options: ["function => (a, b) { }", "(a, b) => { }", "=> function(a, b) { }", "function(a, b) => { }"],
        correct: 1,
        explanation: "Les fonctions fléchées utilisent la syntaxe (params) => { corps }."
    },
    {
        question: "Comment sélectionne-t-on un élément par sa classe en JS ?",
        options: ["document.getElementByClass()", "document.querySelector('.classe')", "document.findClass()", "document.selectClass()"],
        correct: 1,
        explanation: "document.querySelector('.classe') sélectionne le premier élément avec cette classe."
    },
    {
        question: "Quelle propriété CSS contrôle l'espacement entre les lettres ?",
        options: ["word-spacing", "text-spacing", "letter-spacing", "character-spacing"],
        correct: 2,
        explanation: "letter-spacing contrôle l'espacement entre les caractères."
    },
    {
        question: "Quel protocole est utilisé pour les sites web sécurisés ?",
        options: ["HTTP", "FTP", "HTTPS", "SSH"],
        correct: 2,
        explanation: "HTTPS utilise le chiffrement SSL/TLS pour sécuriser les communications web."
    },
    {
        question: "Quelle méthode convertit du JSON en objet JavaScript ?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.convert()"],
        correct: 0,
        explanation: "JSON.parse() convertit une chaîne JSON en objet JavaScript."
    },
    {
        question: "Quelle unité CSS est relative à la taille de police du parent ?",
        options: ["px", "em", "vh", "vw"],
        correct: 1,
        explanation: "em est relative à la taille de police de l'élément parent."
    },
    {
        question: "Quel attribut HTML rend un champ obligatoire ?",
        options: ["mandatory", "required", "necessary", "validate"],
        correct: 1,
        explanation: "L'attribut 'required' empêche la soumission si le champ est vide."
    }
];

// Quiz Functionality
function initQuiz() {
    const startBtn = document.getElementById('start-quiz');
    const quizIntro = document.getElementById('quiz-intro');
    const quizForm = document.getElementById('quiz-form');
    const questionsContainer = document.getElementById('quiz-questions');
    const submitBtn = document.getElementById('submit-quiz');
    const resetBtn = document.getElementById('reset-quiz');
    const resultsSection = document.getElementById('quiz-results');
    
    // Start quiz
    startBtn.addEventListener('click', function() {
        quizIntro.style.display = 'none';
        quizForm.style.display = 'block';
        
        // Render questions
        questionsContainer.innerHTML = quizQuestions.map((q, i) => `
            <article class="quiz-question" data-question="${i + 1}">
                <div class="question-header">
                    <span class="question-number">${i + 1}</span>
                    <p class="question-text">${q.question}</p>
                </div>
                <div class="options-list">
                    ${q.options.map((opt, j) => `
                        <div class="option-item">
                            <input type="radio" id="q${i}_opt${j}" name="question_${i}" value="${j}">
                            <label for="q${i}_opt${j}" class="option-label">
                                <span class="option-marker"></span>
                                <span class="option-text">${opt}</span>
                            </label>
                        </div>
                    `).join('')}
                </div>
            </article>
        `).join('');
    });
    
    // Submit quiz
    quizForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Check all answered
        const unanswered = [];
        quizQuestions.forEach((_, i) => {
            if (!document.querySelector(`input[name="question_${i}"]:checked`)) {
                unanswered.push(i + 1);
            }
        });
        
        if (unanswered.length > 0) {
            alert(`Répondez à toutes les questions. Manquantes: ${unanswered.join(', ')}`);
            return;
        }
        
        // Calculate score
        let score = 0;
        const details = quizQuestions.map((q, i) => {
            const selected = parseInt(document.querySelector(`input[name="question_${i}"]:checked`).value);
            const isCorrect = selected === q.correct;
            if (isCorrect) score++;
            return { q, i, selected, isCorrect };
        });
        
        const percentage = Math.round((score / quizQuestions.length) * 100);
        
        // Display results
        document.getElementById('score-value').textContent = score;
        document.getElementById('score-progress').style.width = `${percentage}%`;
        
        let message = percentage >= 80 ? 'Excellent !' : 
                      percentage >= 60 ? 'Bien joué !' : 
                      percentage >= 40 ? 'Pas mal !' : 'Révisez et réessayez.';
        document.getElementById('score-message').textContent = message;
        
        // Show corrections
        document.getElementById('corrections-list').innerHTML = details.map(d => `
            <div class="correction-item ${d.isCorrect ? 'correct' : 'incorrect'}">
                <div class="correction-header">
                    <span class="correction-status">${d.isCorrect ? '✓' : '✗'}</span>
                    <span class="correction-question">Q${d.i + 1}: ${d.q.question}</span>
                </div>
                <div class="correction-answers">
                    <p>Votre réponse: ${d.q.options[d.selected]}</p>
                    ${!d.isCorrect ? `<p>Réponse correcte: ${d.q.options[d.q.correct]}</p>` : ''}
                </div>
                <p class="correction-explanation"><strong>Explication:</strong> ${d.q.explanation}</p>
            </div>
        `).join('');
        
        submitBtn.style.display = 'none';
        resetBtn.style.display = 'inline-flex';
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Reset quiz
    resetBtn.addEventListener('click', function() {
        resultsSection.style.display = 'none';
        quizForm.style.display = 'none';
        quizIntro.style.display = 'block';
        submitBtn.style.display = 'inline-flex';
        resetBtn.style.display = 'none';
        quizForm.reset();
    });
}

// Contact Form Validation
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');
    const sendAnotherBtn = document.getElementById('send-another');
    
    const validators = {
        name: v => !v.trim() ? 'Le nom est obligatoire.' : v.trim().length < 2 ? 'Minimum 2 caractères.' : '',
        email: v => !v.trim() ? 'L\'email est obligatoire.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Email invalide.' : '',
        subject: v => !v ? 'Sélectionnez un sujet.' : '',
        message: v => !v.trim() ? 'Le message est obligatoire.' : v.trim().length < 10 ? 'Minimum 10 caractères.' : ''
    };
    
    // Validate on blur
    Object.keys(validators).forEach(field => {
        const el = document.getElementById(field);
        const errorEl = document.getElementById(`${field}-error`);
        if (el && errorEl) {
            el.addEventListener('blur', () => {
                const error = validators[field](el.value);
                el.classList.toggle('error', !!error);
                errorEl.textContent = error;
            });
        }
    });
    
    // Submit form
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        Object.keys(validators).forEach(field => {
            const el = document.getElementById(field);
            const errorEl = document.getElementById(`${field}-error`);
            if (el && errorEl) {
                const error = validators[field](el.value);
                el.classList.toggle('error', !!error);
                errorEl.textContent = error;
                if (error) isValid = false;
            }
        });
        
        if (isValid) {
            form.style.display = 'none';
            successMessage.style.display = 'block';
        }
    });
    
    // Send another
    if (sendAnotherBtn) {
        sendAnotherBtn.addEventListener('click', function() {
            successMessage.style.display = 'none';
            form.style.display = 'flex';
            form.reset();
            Object.keys(validators).forEach(field => {
                const el = document.getElementById(field);
                const errorEl = document.getElementById(`${field}-error`);
                if (el) el.classList.remove('error');
                if (errorEl) errorEl.textContent = '';
            });
        });
    }
}
