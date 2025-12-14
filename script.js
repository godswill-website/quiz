const questions=[
    {
        question: "Which programming language is mostly used for artificial intelligent?",
        answers:[
            {text: "Python", correct:true},
            {text: "C++", correct:false},
            {text: "C#", correct:false},
            {text: "Javascript", correct:false}
        ]
    },
    {
        question: "The programming language that is popularly known for web development is called?",
        answers:[
            {text: "Java", correct:false},
            {text: "C++", correct:false},
            {text: "Javascript", correct: true},
            {text: "C#", correct:false}
        ]
    },
    {
        question: "Which programming language is known for game development?",
        answers:[
            {text: "Javascript", correct:false},
            {text: "Python", correct:false},
            {text: "Java", correct:false},
            {text: "C++", correct:true}
        ]
    },
    {
        question: "Who is the SEO of facebook?",
        answers: [
            {text: "Mark zuckerberg", correct:true},
            {text:" Williams", correct:false},
            {text: "Elon musk", correct:false},
            {text: "Matthew", correct:false}
        ]
    },
    {
       question: "What is an atom?",
       answers:[
            {text: "The smallest particle of an element", correct:true},
            {text: "The smallest particle of a substance", correct:false},
            {text: "The most reactive element", correct:false},
            {text: "The least particle of an element", correct:false}
       ]
    }
];

const questionElement=document.getElementById("question");
const answerButton=document.getElementById("answer-button");
const nextButton=document.getElementById("next-Button");

function startQuiz(){
    score=0;
    currentQuestionIndex=0;
    nextButton.innerHTML="Next";
    showQuestion();
};

function showQuestion(){
 currentQuestion=questions[currentQuestionIndex];
 const questionNo=currentQuestionIndex+1;
 questionElement.innerHTML=questionNo+ ". "+currentQuestion.question;
 resetState();

 currentQuestion.answers.forEach(answer=>{
   button=document.createElement("button");
   button.innerHTML=answer.text;
   button.classList.add("btn");
   answerButton.appendChild(button);
   if(answer.correct){
    button.dataset.correct= answer.correct;
   }
   button.addEventListener("click", selectAnswer)
})
}

function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct=="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button=>{
       if(button.dataset.correct=="true"){
        button.classList.add("correct");
       }
       button.disabled=true;
    })
    nextButton.style.display="block";
}

nextButton.addEventListener("click", ()=>{
   if(currentQuestionIndex<questions.length){
      handleNextButton()
   }else{
    startQuiz();
   }
})

function handleNextButton(){
    currentQuestionIndex++
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}`;
    nextButton.innerHTML="Play Again";
    nextButton.style.display="block";
}
startQuiz();