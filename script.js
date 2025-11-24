const questions = [
    {
        question: "What is a correct syntax to output 'Hello World' in Java?",
        answers: [
            { text: "System.out.println('Hello World');" , correct: true },
            { text: "echo('Hello World');" , correct: false },
            { text: "print('Hello World');" , correct: false },
            { text: "Console.WriteLine('Hello World');" , correct: false },
        ]
    },
    {
        question: "Which data type is used to create a variable that should store text?",
        answers: [
            { text: "string" , correct: false },
            { text: "String" , correct: true },
            { text: "myString" , correct: false },
            { text: "Txt" , correct: false },
        ]
    },
    {
        question: "How do you create a variable with the numeric value 5?",
        answers: [
            { text: "float x = 5;" , correct: false },
            { text: "int x = 5;" , correct: true },
            { text: "num x = 5" , correct: false },
            { text: "x = 5;" , correct: false },
        ]
    },
    {
        question: "Array indexes start with:",
        open: true,
        correctAnswer: "0"
    },
    {
        question: "Java is short for 'JavaScript'.",
        dropdown: true,
        options: ["Option","True", "False"],
        correctOption: "False"
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const openQuestionElement = document.getElementById("open-question");
const dropdownQuestionElement = document.getElementById("dropdown-question");
const startBtn = document.getElementById('start-btn');
const nameContainer = document.querySelector('.name');
const quizContainer = document.querySelector('.conteiner');

let currentQuestionIndex = 0;
let score = 0;

function shuffleQuestions(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function shuffleAnswers(answers) {
    for (let i = answers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    return answers;
}

function shuffleOptions(options) {
    const shuffledOptions = [...options];
    for (let i = 1; i < shuffledOptions.length; i++) {
        const j = Math.floor(Math.random() * (shuffledOptions.length - 1)) + 1;
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }
    return shuffledOptions;
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    shuffleQuestions(questions);
    showQuestion();
    let currentQuestion = questions[currentQuestionIndex];

}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    if (currentQuestion.open) {
        openQuestionElement.style.display = "block";
        nextButton.style.display = "block";
        resetOpenAnswer();
    } else {
        openQuestionElement.style.display = "none";
    }

    if (currentQuestion.dropdown) {
        dropdownQuestionElement.style.display = "block";
        nextButton.style.display = "block";

        const dropdownAnswerElement = document.getElementById("dropdown-answer");
        dropdownAnswerElement.innerHTML = "";

        const shuffledOptions = shuffleOptions(currentQuestion.options);
        shuffledOptions.forEach((option, index) => {
            const optionElement = document.createElement("option");
            optionElement.value = option;
            optionElement.textContent = index === 0 ? option : shuffledOptions[index];
            dropdownAnswerElement.appendChild(optionElement);
        });

        resetDropdownAnswer();
    } else {
        dropdownQuestionElement.style.display = "none";
    }

    if (!currentQuestion.open && !currentQuestion.dropdown) {
        shuffleAnswers(currentQuestion.answers);
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement("button");
            button.innerHTML = answer.text;
            button.classList.add("btn");
            answerButtons.appendChild(button);
            if (answer.correct) {
                button.dataset.correct = "true";
            }
            button.addEventListener("click", selectAnswer);
        });
    }
}

function resetState(){
    nextButton.style.display = "none";
    while (answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else{
        showScore();
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    const getName = document.getElementById('username').value.trim().toUpperCase();
    const percentage = (score / questions.length) * 100;
    questionElement.innerHTML = `Well done, you got ${percentage}%, ${getName}.`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
    document.getElementById("open-question").style.display = "none";
    const dropdownQuestionElement = document.getElementById("dropdown-question");
    dropdownQuestionElement.style.display = "none";
    resetDropdownAnswer();
}

function resetOpenAnswer() {
    const openAnswerElement = document.getElementById("open-answer");
    openAnswerElement.value = "";
}

function resetDropdownAnswer() {
    const dropdownAnswerElement = document.getElementById("dropdown-answer");
    dropdownAnswerElement.selectedIndex = 0;
}

function checkOpenAnswer() {
    const openAnswerElement = document.getElementById("open-answer");
    const userAnswer = openAnswerElement.value.trim().toLowerCase();
    const correctAnswer = questions[currentQuestionIndex].correctAnswer.toLowerCase();
    if (userAnswer === correctAnswer) {
        score++;
    }
}

function checkDropdownAnswer() {
    const selectedOption = document.getElementById("dropdown-answer").value;
    const correctOption = questions[currentQuestionIndex].correctOption;
    if (selectedOption === correctOption) {
        score++;
    }
}

startBtn.addEventListener('click', () => {
    let userName = document.getElementById('username').value.trim();
    if (userName !== '') {
        nameContainer.style.display = 'none';
        quizContainer.style.display = 'block';
        startQuiz();
    } else {
        alert('Please enter your name to start the quiz.');
        startBtn();
    }
    document.querySelector('.getName').style.display = 'none';

});

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        if (questions[currentQuestionIndex].open) {
            checkOpenAnswer();
        } else if (questions[currentQuestionIndex].dropdown) {
            checkDropdownAnswer();
        }
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();
