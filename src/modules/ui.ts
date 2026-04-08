import { fetchQuestions, IQuestion } from './questions.js';
import { calculateScore, leaderboard } from './scoring.js';

let questions: IQuestion[] = [];
let currentIndex = 0;
let answers: (string | number)[] = [];
let playerName = "";

export function initUI() {
    const startBtn = document.getElementById("startBtn")!;
    const restartBtn = document.getElementById("restartBtn")!;

    startBtn.addEventListener("click", async () => {
        const input = document.getElementById("playerName") as HTMLInputElement;
        playerName = input.value;

        if (!playerName) {
            alert("Bitte Namen eingeben!");
            return;
        }


        document.getElementById("player-input")!.style.display = "none";
        document.getElementById("quiz-container")!.style.display = "block";

        resetQuiz(); 
        questions = await fetchQuestions();
        showQuestion();
    });

    restartBtn.addEventListener("click", () => {
        resetQuiz();

        document.getElementById("result")!.innerHTML = "";

        document.getElementById("quiz-container")!.style.display = "none";

        restartBtn.style.display = "none";

        document.getElementById("player-input")!.style.display = "block";

        (document.getElementById("playerName") as HTMLInputElement).value = "";
    });
}

function showQuestion() {
    const q = questions[currentIndex];
    document.getElementById("question")!.textContent = q.question;
    document.getElementById("progress")!.textContent =
        `Frage ${currentIndex + 1} / ${questions.length}`;

    const optionsDiv = document.getElementById("options")!;
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline-primary d-block mt-2";
        btn.textContent = option.toString();

        btn.onclick = () => handleAnswer(option);

        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(selected: string | number) {
    answers.push(selected);

    currentIndex++;

    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    document.getElementById("quiz-container")!.style.display = "none";

    const result = calculateScore(questions, answers, playerName);

    const resultDiv = document.getElementById("result")!;
    resultDiv.innerHTML = `
        <h3>Ergebnis für ${playerName}</h3>
        <p>Punkte: ${result.totalPoints} / ${result.maxPoints}</p>
        <p>Prozent: ${result.percentage}%</p>
    `;

    document.getElementById("restartBtn")!.style.display = "block";

    renderLeaderboard();
}

function renderLeaderboard() {
    const list = document.getElementById("leaderboardList")!;
    list.innerHTML = "";

    leaderboard.forEach(player => {
        let total = 0;

        Object.values(player.score).forEach(cat => {
            total += cat.totalPoints;
        });

        const li = document.createElement("li");
        li.textContent = `${player.name}: ${total} Punkte`;

        list.appendChild(li);
    });
}

function resetQuiz() {
    currentIndex = 0;
    answers = [];
    questions = [];
}