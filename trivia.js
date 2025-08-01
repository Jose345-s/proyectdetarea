document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        {
            question: "¿Qué lenguaje de programación se usa para estructurar el contenido de una página web?",
            options: ["CSS", "HTML", "JavaScript", "Python"],
            answer: "HTML"
        },
        {
            question: "¿Qué significa el acrónimo DOM en JavaScript?",
            options: ["Document Object Model", "Data Object Model", "Document Order Model", "Digital Order Manager"],
            answer: "Document Object Model"
        },
        {
            question: "¿Cuál de los siguientes no es un tipo de dato primitivo en JavaScript?",
            options: ["string", "number", "boolean", "array"],
            answer: "array"
        },
        {
            question: "¿Qué método se usa para agregar un elemento al final de un arreglo en JavaScript?",
            options: ["pop()", "shift()", "push()", "splice()"],
            answer: "push()"
        },
        {
            question: "¿Cuál es el propósito de un 'commit' en Git?",
            options: ["Enviar cambios a un servidor remoto", "Guardar un instantánea de los cambios en el repositorio local", "Crear una nueva rama", "Fusionar dos ramas"],
            answer: "Guardar un instantánea de los cambios en el repositorio local"
        },
        {
            question: "¿Qué significa la sigla 'API' en el contexto de desarrollo web?",
            options: ["Application Program Interface", "Advanced Programming Instruction", "Automated Public Interaction", "Algorithmic Process Integration"],
            answer: "Application Program Interface"
        },
        {
            question: "¿Qué bucle se usa para iterar sobre las propiedades de un objeto en JavaScript?",
            options: ["for...of", "for...in", "while", "do...while"],
            answer: "for...in"
        }
    ];

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const scoreDisplay = document.getElementById('score');
    const feedback = document.getElementById('feedback');
    const timerDisplay = document.getElementById('timer');
    const historyList = document.getElementById('history-list');

    let currentQuestionIndex = 0;
    let score = 0;
    let timer;

    const startTimer = () => {
        let timeLeft = 10;
        timerDisplay.textContent = timeLeft;
        timer = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                feedback.textContent = '¡Tiempo agotado!';
                feedback.className = 'incorrect';
                setTimeout(() => nextQuestion(), 1500);
            }
        }, 1000);
    };

    const showQuestion = () => {
        clearInterval(timer);
        const currentQuestion = questions[currentQuestionIndex];
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';
        feedback.textContent = '';
        startTimer();

        currentQuestion.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.addEventListener('click', () => {
                checkAnswer(option, currentQuestion.answer);
            });
            optionsContainer.appendChild(button);
        });
    };

    const checkAnswer = (selectedOption, correctAnswer) => {
        clearInterval(timer);
        optionsContainer.querySelectorAll('button').forEach(button => {
            button.disabled = true;
        });

        if (selectedOption === correctAnswer) {
            score++;
            scoreDisplay.textContent = score;
            feedback.textContent = '¡Correcto!';
            feedback.className = 'correct';
        } else {
            feedback.textContent = `Incorrecto. La respuesta correcta era: ${correctAnswer}`;
            feedback.className = 'incorrect';
        }

        setTimeout(() => nextQuestion(), 2000);
    };

    const nextQuestion = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            endQuiz();
        }
    };

    const endQuiz = () => {
        clearInterval(timer);
        questionText.textContent = '¡Trivia Terminada!';
        optionsContainer.innerHTML = '';
        feedback.textContent = `Tu puntaje final es: ${score} de ${questions.length}`;

        saveScoreToHistory();
        renderHistory();
    };

    const saveScoreToHistory = () => {
        let history = JSON.parse(localStorage.getItem('triviaHistory')) || [];
        const newEntry = {
            score: score,
            total: questions.length,
            date: new Date().toLocaleString()
        };
        history.push(newEntry);
        localStorage.setItem('triviaHistory', JSON.stringify(history));
    };

    const renderHistory = () => {
        let history = JSON.parse(localStorage.getItem('triviaHistory')) || [];
        historyList.innerHTML = '';
        history.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = `Puntaje: ${entry.score}/${entry.total} - Fecha: ${entry.date}`;
            historyList.appendChild(li);
        });
    };

    showQuestion();
    renderHistory();
});