// Fonction pour passer de la page d'accueil au quiz
function startQuizPage() {
    document.getElementById("home-page").style.display = "none";
    document.getElementById("quiz-page").style.display = "block";
    startQuiz();
}

// Fonction pour revenir à la page d'accueil
function goBackToHome() {
    document.getElementById("quiz-page").style.display = "none";
    document.getElementById("home-page").style.display = "flex";
}

// Tableau de questions original
const originalQuestions = [
    { q: "Que signifie 'trier les déchets' ?", answers: ["Les mélanger", "Les séparer selon leur type", "Les enterrer"], correct: 1 },
    { q: "Pourquoi trier les déchets ?", answers: ["Pour polluer plus", "Pour recycler et protéger la nature", "Pour décorer la maison"], correct: 1 },
    { q: "Quel objet peut-on réutiliser ?", answers: ["Sac en tissu", "Canette jetée", "Papier sale"], correct: 0 },
    { q: "Quelle est la couleur habituelle des poubelles de recyclage plastique ?", answers: ["Jaune", "Rouge", "Bleu"], correct: 0 },
    { q: "Que faire avec du papier encore propre ?", answers: ["Le jeter", "Le réutiliser", "Le brûler"], correct: 1 },
    { q: "Pourquoi les déchets plastiques sont dangereux ?", answers: ["Ils se décomposent très vite", "Ils polluent longtemps et blessent les animaux", "Ils nourrissent les plantes"], correct: 1 },
    { q: "Que faire des vieux vêtements abîmés ?", answers: ["Les jeter n’importe où", "Les recycler ou les transformer", "Les laisser dehors"], correct: 1 },
    { q: "Quel est l’avantage du compostage ?", answers: ["Nourrir le sol naturellement", "Créer des déchets en plus", "Produire du plastique"], correct: 0 },
    { q: "Vrai ou Faux : Recycler aide à économiser les ressources naturelles.", answers: ["Vrai", "Faux"], correct: 0 },
    { q: "Dans quelle poubelle mettre du verre cassé ?", answers: ["Recyclage verre", "Compost", "Plastique"], correct: 0 },
    { q: "Que mettre dans un compost ?", answers: ["Restes de légumes, feuilles", "Plastique", "Verre cassé"], correct: 0 },
    { q: "Dans quelle poubelle mettre les bouteilles en plastique ?", answers: ["Poubelle recyclage", "Poubelle compost", "Poubelle ordinaire"], correct: 0 },
    { q: "Quel type de déchet peut être recyclé ?", answers: ["Plastique, papier, métal", "Terre, sable", "Eau sale"], correct: 0 },
    { q: "Vrai ou Faux : On peut mettre des piles usées dans la nature.", answers: ["Vrai", "Faux"], correct: 1 },
    { q: "Le compostage permet de recycler quels déchets ?", answers: ["Déchets alimentaires et déchets de jardin", "Plastique et métal", "Verre et piles"], correct: 0 },
    { q: "Le verre peut être recyclé indéfiniment ?", answers: ["Vrai", "Faux"], correct: 0 },
    { q: "Quel geste évite le gaspillage alimentaire ?", answers: ["Planifier les repas et conserver correctement les aliments", "Jeter les restes", "Acheter plus que nécessaire"], correct: 0 },
    { q: "Quelle action réduit le poids des déchets plastiques à la source ?", answers: ["Utiliser des produits avec sacs réutilisables et éviter les emballages superflus", "Acheter beaucoup de plastique", "Brûler les déchets"], correct: 0 },
    { q: "Quel matériau est le plus facile à recycler ?", answers: ["Le verre", "Le plastique", "Le papier sale"], correct: 0 }
];

let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let isGameMode = true;

// Fonction pour mélanger un tableau (Fisher-Yates shuffle)
function shuffleQuestions(array) {
    let arr = array.slice();
    for (let i = arr.length -1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Fonction pour prendre 5 questions aléatoires parmi toutes
function pickFiveRandomQuestions() {
    const shuffled = shuffleQuestions(originalQuestions);
    return shuffled.slice(0, 5);
}

// Fonction pour lancer les confettis "plof"
function launchConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    const colors = ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = Math.random() * 100 + 'vh';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confetti-fall ${3 + Math.random() * 3}s linear forwards`;
        container.appendChild(confetti);
    }
}

// Animation CSS pour les confettis
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% { transform: translateY(-10vh) translateX(0); opacity: 1; }
        100% { transform: translateY(110vh) translateX(100px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Démarrer le quiz
function startQuiz() {
    questions = pickFiveRandomQuestions();  // 5 questions aléatoires
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    isGameMode = true;
    document.getElementById("result-content").classList.remove("active");
    document.querySelector(".question-container").style.display = "block";
    loadQuestion();
}

// Fonction retour (bouton retour)
function goBack() {
    if (!isGameMode) {
        // Si on est sur l'écran résultat, recommencer le quiz
        startQuiz();
        return;
    }
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    } else {
        // Premier question, revenir à l'accueil
        goBackToHome();
    }
}

// Charger une question
function loadQuestion() {
    isGameMode = true;
    document.getElementById("result-content").classList.remove("active");
    document.querySelector(".question-container").style.display = "block";
    document.getElementById("answers").style.display = "flex";
    document.getElementById("validate-btn").style.display = "none";

    const q = questions[currentQuestion];
    document.getElementById("question-number").textContent = currentQuestion + 1;
    document.getElementById("question").textContent = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";
    ["A", "B", "C"].forEach((letter, index) => {
        if (q.answers[index]) {
            const btn = document.createElement("button");
            btn.className = "answer-btn";
            btn.innerHTML = `<div class="answer-letter">${letter}</div><div>${q.answers[index]}</div>`;
            btn.onclick = () => selectAnswer(btn, index);
            answersDiv.appendChild(btn);
        }
    });
    selectedAnswer = null;
}

// Sélectionner une réponse
function selectAnswer(button, index) {
    document.querySelectorAll('.answer-btn').forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    selectedAnswer = index;
    document.getElementById("validate-btn").style.display = "block";
}

// Valider la réponse
function validateAnswer() {
    if (selectedAnswer === null) {
        alert('Veuillez sélectionner une réponse');
        return;
    }
    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        setTimeout(loadQuestion, 500);
    } else {
        setTimeout(endQuiz, 500);
    }
}

// Fin du quiz
function endQuiz() {
    isGameMode = false;
    document.querySelector(".question-container").style.display = "none";
    document.getElementById("result-content").classList.add("active");

    const resultMessage = document.getElementById("result-message");
    const scoreDisplay = document.getElementById("score-display");
    const responsibilityMessage = document.getElementById("responsibility-message");

    scoreDisplay.textContent = `Ton score : ${score}/5`;
    if (score >= 3) {
        launchConfetti();
        resultMessage.innerHTML = `<div class="wow-text">Félicitations ! 🎉 Vous avez réussi !</div>`;
        responsibilityMessage.textContent = "Vous êtes responsable";
        document.getElementById("nextlevel-btn").style.display = "block";
        document.getElementById("restart-btn").style.display = "none";
    } else {
        resultMessage.innerHTML = `<div class="oh-non-text">Dommage... 😢 Essayez encore !</div>`;
        responsibilityMessage.textContent = "Vous êtes irresponsable";
        document.getElementById("restart-btn").style.display = "block";
        document.getElementById("nextlevel-btn").style.display = "none";
    }
}

// Recommencer le quiz
function restartQuiz() {
    document.getElementById("result-content").classList.remove("active");
    startQuiz();
}

// Niveau suivant
function nextLevel() {
    alert("🎉 Bravo ! Tu passes au niveau suivant 🎉!");
}

// Liaison bouton retour à la fonction goBack
document.getElementById("backScreen3").addEventListener("click", goBack);
