"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaderboard = void 0;
exports.calculateScore = calculateScore;
exports.leaderboard = [];
function assignPoints(question) {
    switch (question.difficulty) {
        default:
            return 1;
            break;
        case "medium":
            return 2;
            break;
        case "hard":
            return 3;
            break;
    }
}
async function calculateScore(questions, answers, name) {
    const score = {};
    let counter = 0;
    questions.forEach(question => {
        if (!score[question.category]) {
            score[question.category] = { totalScore: 0, totalPoints: 0, maxPoints: 0 };
        }
        if (question.answer == answers[counter]) {
            score[question.category].totalPoints += assignPoints(question);
        }
        score[question.category].maxPoints += assignPoints(question);
        counter++;
        score[question.category].totalScore = Math.round((score[question.category].totalPoints / score[question.category].maxPoints) * 100);
    });
    const playerData = {
        name: name,
        score: score
    };
    exports.leaderboard.push(playerData);
    return score;
}
