"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchQuestions = fetchQuestions;
class Question {
    constructor(category, question, options, answer, difficulty) {
        this.category = category;
        this.question = question;
        this.options = options;
        this.answer = answer;
        this.difficulty = difficulty;
    }
    getOptions() {
        return this.options;
    }
    getAnswer() {
        return this.answer;
    }
}
async function fetchQuestions() {
    let questions = [];
    const response = await fetch('questions.json');
    const data = await response.json();
    shuffleArray(data);
    for (let i = 0; i < 5; i++) {
        const element = data[i];
        questions.push(new Question(element.category, element.question, element.options, element.answer, element.difficulty));
    }
    return questions;
}
function shuffleArray(array) {
    array.sort(() => Math.random() - 0.5);
}
