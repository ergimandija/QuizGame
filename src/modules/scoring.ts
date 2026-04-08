import { IQuestion } from "./questions.js";
export interface IPlayerData {
    name: string;
    score: {
        [category: string]: {
                totalScore: number;
                totalPoints: number;
                maxPoints: number;
            }
        } 
}

export let leaderboard: IPlayerData[] = [];

function assignPoints(question: IQuestion): number {
    switch(question.difficulty){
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

export interface IScoreResult {
    categoryScores: {
        [category: string]: {
            totalScore: number;
            totalPoints: number;
            maxPoints: number;
        }
    };
    totalPoints: number;
    maxPoints: number;
    percentage: number;
}

export function calculateScore( questions: IQuestion[], answers: (string | number)[], name: string): IScoreResult {

    const score: IScoreResult["categoryScores"] = {};

    let totalPoints = 0;
    let maxPoints = 0;

    questions.forEach((question, index) => {

        if (!score[question.category]) {
            score[question.category] = {
                totalScore: 0,
                totalPoints: 0,
                maxPoints: 0
            };
        }

        const points = assignPoints(question);

        score[question.category].maxPoints += points;
        maxPoints += points;

        if (question.answer == answers[index]) {
            score[question.category].totalPoints += points;
            totalPoints += points;
        }

        score[question.category].totalScore = Math.round(
            (score[question.category].totalPoints /
             score[question.category].maxPoints) * 100
        );
    });

    const percentage = maxPoints > 0
        ? Math.round((totalPoints / maxPoints) * 100)
        : 0;

    const result: IScoreResult = {
        categoryScores: score,
        totalPoints,
        maxPoints,
        percentage
    };

    leaderboard.push({
        name,
        score
    });

    return result;
}

