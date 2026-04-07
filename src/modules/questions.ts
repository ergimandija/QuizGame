export interface IQuestion {
    category: string;
    question: string;
    options: (string|number)[];
    answer: string|number;
    difficulty: 'easy'|'medium'|'hard';

}

class Question implements IQuestion {
    category: string;
    question: string;
    options: (string | number)[];
    answer: string | number;
    difficulty: "easy" | "medium" | "hard";
    constructor(category: string,question: string, options: (string | number)[],answer: string | number,difficulty:"easy" | "medium" | "hard"){
        this.category = category;
        this.question = question;
        this.options=options;
        this.answer = answer;
        this.difficulty = difficulty;
    }

    getOptions(): (string|number)[]{
        return this.options;
    }
    getAnswer(): (string|number){
        return this.answer;
    }
}
export async function fetchQuestions(): Promise<IQuestion[]> {
        let questions: Question[] = [];
        const response = await fetch('questions.json');

        const data:IQuestion[]  = await response.json();
        shuffleArray(data);
        for(let i=0;i<5;i++){
            const element: IQuestion = data[i];
             questions.push(new Question(element.category, element.question, element.options, element.answer, element.difficulty));
        }
        
        return questions;

}

function shuffleArray(array: any[]) {
    array.sort(()=> Math.random() - 0.5);
}