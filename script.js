
// ==========================================
// CYBERSAFE - INTERACTIVE QUIZ
// Version 1.0
// ==========================================

const questions = [

    {
        question: "What is phishing in cybersecurity?",
        answers: [
            "A method of protecting networks",
            "A fraudulent attempt to steal sensitive information",
            "A type of computer hardware",
            "A secure encryption method"
        ],
        correct: 1,
        explanation: "Phishing is a social engineering attack that tricks people into revealing sensitive information."
    },

    {
        question: "Which password is the strongest?",
        answers: [
            "12345678",
            "password123",
            "MyName2008",
            "T9#kL2!vP8@q"
        ],
        correct: 3,
        explanation: "A strong password should be long, unique, and difficult to guess."
    },

    {
        question: "What does malware mean?",
        answers: [
            "Malicious software designed to harm or exploit systems",
            "A computer security update",
            "A type of secure password",
            "A network connection"
        ],
        correct: 0,
        explanation: "Malware is software designed to damage, disrupt, or gain unauthorized access to systems."
    },

    {
        question: "What is the main purpose of a firewall?",
        answers: [
            "To increase screen brightness",
            "To store personal photos",
            "To monitor and control network traffic",
            "To create stronger passwords"
        ],
        correct: 2,
        explanation: "A firewall monitors and filters incoming and outgoing network traffic based on security rules."
    },

    {
        question: "What does HTTPS indicate?",
        answers: [
            "The website has no security risks",
            "The connection uses encrypted communication",
            "The website is always trustworthy",
            "The website does not collect data"
        ],
        correct: 1,
        explanation: "HTTPS encrypts data exchanged between your browser and the website, but does not guarantee that the site itself is trustworthy."
    },

    {
        question: "What is Multi-Factor Authentication (MFA)?",
        answers: [
            "Using multiple usernames",
            "Changing your password every hour",
            "Using more than one verification factor",
            "Sharing your account with others"
        ],
        correct: 2,
        explanation: "MFA adds extra verification steps to help protect accounts."
    },

    {
        question: "What should you do with a suspicious email attachment?",
        answers: [
            "Open it immediately",
            "Forward it to everyone",
            "Download it to check",
            "Avoid opening it and verify the sender"
        ],
        correct: 3,
        explanation: "Unexpected attachments may contain malicious files. Verify the sender through a trusted channel."
    },

    {
        question: "What is the purpose of encryption?",
        answers: [
            "To convert information into a protected format",
            "To delete all computer files",
            "To increase internet speed",
            "To remove passwords"
        ],
        correct: 0,
        explanation: "Encryption transforms readable information into ciphertext that requires the appropriate key to understand."
    },

    {
        question: "What is social engineering?",
        answers: [
            "A computer programming language",
            "Manipulating people into revealing information or taking unsafe actions",
            "A type of computer processor",
            "A method of backing up files"
        ],
        correct: 1,
        explanation: "Social engineering exploits human trust and behavior to gain information or access."
    },

    {
        question: "Why are software updates important?",
        answers: [
            "They always make devices faster",
            "They remove the need for antivirus software",
            "They can fix security vulnerabilities and bugs",
            "They prevent every possible cyberattack"
        ],
        correct: 2,
        explanation: "Updates often include security patches that fix known vulnerabilities."
    }

];


// ==========================================
// ELEMENTS
// ==========================================

const startButton = document.getElementById("startQuiz");
const quizContainer = document.getElementById("quizContainer");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");

const questionCounter = document.getElementById("questionCounter");
const progressFill = document.getElementById("progressFill");

const feedback = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");
const resultContainer = document.getElementById("quizResult");


// ==========================================
// QUIZ STATE
// ==========================================

let currentQuestion = 0;
let score = 0;
let answered = false;


// ==========================================
// START QUIZ
// ==========================================

startButton.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;
    answered = false;

    startButton.hidden = true;
    quizContainer.hidden = false;

    quizContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    showQuestion();

});


// ==========================================
// DISPLAY QUESTION
// ==========================================

function showQuestion() {

    answered = false;

    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progressFill.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answerOptions.innerHTML = "";

    feedback.textContent = "";

    nextButton.hidden = true;

    resultContainer.hidden = true;

    current.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answerOptions.appendChild(button);

    });

}


// ==========================================
// CHECK ANSWER
// ==========================================

function selectAnswer(selectedIndex, selectedButton) {

    if (answered) return;

    answered = true;

    const current = questions[currentQuestion];

    const buttons =
        answerOptions.querySelectorAll(".answer-option");

    buttons.forEach(button => {
        button.disabled = true;
    });

    const isCorrect = selectedIndex === current.correct;

    if (isCorrect) {

        score++;

        selectedButton.classList.add("correct");

        feedback.textContent =
            "✓ Correct! " + current.explanation;

    } else {

        selectedButton.classList.add("wrong");

        buttons[current.correct].classList.add("correct");

        feedback.textContent =
            "✗ Incorrect. " + current.explanation;

    }

    nextButton.hidden = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Results →"
            : "Next Question →";

}


// ==========================================
// NEXT QUESTION
// ==========================================

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResults();

    }

});


// ==========================================
// FINAL RESULTS
// ==========================================

function showResults() {

    questionText.textContent = "Quiz Completed!";

    questionCounter.textContent = "Final Results";

    progressFill.style.width = "100%";

    answerOptions.innerHTML = "";

    feedback.textContent = "";

    nextButton.hidden = true;

    resultContainer.hidden = false;

    const percentage =
        Math.round((score / questions.length) * 100);

    let message = "";

    if (percentage >= 80) {

        message = "Excellent work! You have strong cybersecurity awareness.";

    } else if (percentage >= 50) {

        message = "Good effort! Keep learning and improving your knowledge.";

    } else {

        message = "Keep practicing! Every step helps you become more aware.";

    }

    resultContainer.innerHTML = `
        <h3>${percentage}%</h3>
        <p>You scored ${score} out of ${questions.length}.</p>
        <p>${message}</p>
        <button class="primary-button" id="restartQuiz">
            Try Again ↻
        </button>
    `;

    document.getElementById("restartQuiz")
        .addEventListener("click", restartQuiz);

}


// ==========================================
// RESTART QUIZ
// ==========================================

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    answered = false;

    showQuestion();

}


