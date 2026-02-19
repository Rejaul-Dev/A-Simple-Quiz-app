// all Selection Elements
const qusetion = document.getElementById("question-n");
const ansBox = document.getElementById("ans_box");
const nextBtn = document.getElementById("next-btn");

const qusetions = [
  {
    qusetion: "There is a fist qusetin?",
    answer: [
      {
        ans: "Answer A",
        correct: false,
      },
      {
        ans: "Answer B",
        correct: false,
      },
      {
        ans: "Answer C",
        correct: false,
      },
      {
        ans: "Answer D",
        correct: true,
      },
    ],
  },
  {
    qusetion: "There is a first qusetin?",
    answer: [
      {
        ans: "Answer 1",
        correct: false,
      },
      {
        ans: "Answer 2",
        correct: true,
      },
      {
        ans: "Answer 3",
        correct: false,
      },
      {
        ans: "Answer 4",
        correct: false,
      },
    ],
  },
  {
    qusetion: "There is a thrid qusetin?",
    answer: [
      {
        ans: "Answer ক",
        correct: false,
      },
      {
        ans: "Answer খ",
        correct: false,
      },
      {
        ans: "Answer গ",
        correct: false,
      },
      {
        ans: "Answer ঘ",
        correct: true,
      },
    ],
  },
];

let currentQusetionIndex = 0;
let score = 0;

function sratQuiz() {
  currentQusetionIndex = 0;
  score = 0;
  nextBtn.innerHTML = "Next";
  nextBtn.style.display = "none";

  shownQusetion();
}

function shownQusetion() {
  resateQusetion();
  const questionBox = qusetions[currentQusetionIndex];
  const questionNum = currentQusetionIndex + 1 + "." + questionBox.qusetion;
  qusetion.innerHTML = questionNum;

  questionBox.answer.forEach((ansEle) => {
    const ansButton = document.createElement("button");
    ansButton.classList.add("btn");
    ansButton.innerHTML = ansEle.ans;
    ansBox.appendChild(ansButton);
    if (ansEle.correct) {
      ansButton.dataset.correct = ansEle.correct;
    }
    ansButton.addEventListener("click", selectAns);
  });
}

function resateQusetion() {
  nextBtn.style.display = "none";

  while (ansBox.firstChild) {
    ansBox.removeChild(ansBox.firstChild);
  }
}

function selectAns(e) {
  const seletedBtn = e.target;
  const isCorrect = seletedBtn.dataset.correct === "true";
  if (isCorrect) {
    seletedBtn.classList.add("correct");
    score++;
  } else {
    seletedBtn.classList.add("incorrect");
  }

  Array.from(ansBox.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

function showScore() {
  resateQusetion();
  qusetion.innerHTML = `Your Score is: ${score} out of ${qusetions.length}`;
  nextBtn.innerHTML = "Play again!";
  nextBtn.style.display = "block";
}

function handaleNextBtn() {
  currentQusetionIndex++;
  if (currentQusetionIndex < qusetions.length) {
    shownQusetion();
  } else {
    showScore();
  }
}

nextBtn.addEventListener("click", () => {
  if (currentQusetionIndex < qusetions.length) {
    handaleNextBtn();
  } else {
    sratQuiz();
  }
});

sratQuiz();
