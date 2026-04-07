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



export async function calculateScore( questions: IQuestion[], answers: (string|number)[], name:string){
        const score: {
            [category: string]: {
                totalScore: number;
                totalPoints: number;
                maxPoints: number;
            } 
        } = {};
       
        let counter=0;
        questions.forEach( question => {
            if (!score[question.category]) {
                score[question.category] = { totalScore: 0, totalPoints: 0, maxPoints: 0 };
            }
            if(question.answer == answers[counter]){
                            score[question.category].totalPoints += assignPoints(question);   
                            
            }
            score[question.category].maxPoints += assignPoints(question);
            counter++;
            score[question.category].totalScore = Math.round((score[question.category].totalPoints / score[question.category].maxPoints) * 100);

         });

         const playerData: IPlayerData = {
            name: name,
            score: score
         };
        
         leaderboard.push(playerData);
         return score;

}

