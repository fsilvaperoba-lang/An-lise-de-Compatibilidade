const questions = [

{
    question:
    "Quando você encontra algo que desperta sua curiosidade, você normalmente:",

    answers:[
        "Explora imediatamente",
        "Observa com atenção",
        "Analisa antes de decidir",
        "Continua seu caminho"
    ]
},

{
    question:
    "Qual destes ambientes mais te atrai?",

    answers:[
        "Uma floresta após a chuva",
        "Uma praia ao amanhecer",
        "Uma cidade futurista sustentável",
        "Um lugar tranquilo com alguém especial"
    ]
},

{
    question:
    "Você acredita que as melhores conexões acontecem:",

    answers:[
        "Por acaso",
        "Com o tempo",
        "Quando existe química",
        "Todas as anteriores"
    ]
},

{
    question:
    "Se alguém te faz sorrir sem esforço, você:",

    answers:[
        "Percebe imediatamente",
        "Demora um pouco para admitir",
        "Fica curioso para conhecer melhor",
        "Finge que não percebe"
    ]
},

{
    question:
    "Qual dessas atividades parece mais agradável?",

    answers:[
        "Tomar um café",
        "Assistir um filme",
        "Caminhar conversando",
        "Fazer qualquer uma delas com a pessoa certa"
    ]
},

{
    question:
    "Você costuma acreditar em coincidências?",

    answers:[
        "Sim",
        "Às vezes",
        "Raramente",
        "Estou começando a reconsiderar"
    ]
},

{
    question:
    "Como você reage quando alguém demonstra interesse genuíno?",

    answers:[
        "Fico feliz",
        "Fico curioso",
        "Quero conhecer melhor",
        "Depende da pessoa"
    ]
},

{
    question:
    "Se uma oportunidade interessante aparecesse hoje:",

    answers:[
        "Eu diria sim",
        "Eu consideraria seriamente",
        "Eu analisaria os detalhes",
        "Eu recusaria"
    ]
},

{
    question:
    "O que você valoriza mais em uma conexão?",

    answers:[
        "Confiança",
        "Carinho",
        "Companhia",
        "Todas as opções acima"
    ]
},

{
    question:
    "Última pergunta. Você está preparado para receber um resultado importante?",

    answers:[
        "Sim",
        "Com certeza",
        "Estou curioso",
        "Agora preciso saber"
    ]
}

];

let currentQuestion = 0;

const questionElement =
document.getElementById("question");

const answersElement =
document.getElementById("answers");

const progressFill =
document.getElementById("progress-fill");

const progressText =
document.getElementById("progress-text");

function renderQuestion(){

    const current =
    questions[currentQuestion];

    questionElement.textContent =
    current.question;

    answersElement.innerHTML = "";

    current.answers.forEach(answer => {

        const button =
        document.createElement("button");

        button.classList.add("answer-btn");

        button.textContent = answer;

        button.addEventListener(
            "click",
            nextQuestion
        );

        answersElement.appendChild(button);

    });

    const progress =
    (currentQuestion / questions.length) * 100;

    progressFill.style.width =
    `${progress}%`;

    progressText.textContent =
    `${Math.round(progress)}%`;
}

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < questions.length){

        renderQuestion();

    }else{

        startLoading();

    }
}

function startLoading(){

    document
    .querySelector(".container")
    .classList.add("hidden");

    document
    .getElementById("loading-screen")
    .classList.remove("hidden");

    const loadingText =
    document.getElementById("loading-text");

    const steps = [

        "Inicializando sistema...",
        "Analisando padrões comportamentais...",
        "Calculando compatibilidade...",
        "Consultando algoritmos avançados...",
        "Validando resultados...",
        "Gerando recomendação final..."
    ];

    let index = 0;

    const interval = setInterval(() => {

        index++;

        if(index < steps.length){

            loadingText.textContent =
            steps[index];

        }else{

            clearInterval(interval);

            showResult();

        }

    }, 1400);
}

function showResult(){

    document
    .getElementById("loading-screen")
    .classList.add("hidden");

    document
    .getElementById("result-screen")
    .classList.remove("hidden");

}

document
.getElementById("accept")
.addEventListener("click", () => {

    document
    .getElementById("result-screen")
    .classList.add("hidden");

    document
    .getElementById("success-screen")
    .classList.remove("hidden");

});

document
.getElementById("review")
.addEventListener("click", () => {

    alert(
`Solicitação recebida.

Analisando pedido...

Resultado:

Solicitação negada.

Motivo:

Os algoritmos identificaram
compatibilidade extremamente alta.

Recomendação:

Aceitar proposta.`
    );

});

renderQuestion();