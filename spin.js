const questions = [
  {
    img: "honkai-star-rail-march-7th-550x309.jpg",
    answer: "March 7th",
    options: ["March 7th", "Bronya", "Seele", "Himeko"]
  },
  {
    img: "honkai-star-rail-aventurine-materials-ascension-skills-farming.avif",
    answer: "Aventurine",
    options: ["Himeko", "Aventurine", "Clara", "Asta"]
  },
  {
    img: "bronya-genshin-impact.webp",
    answer: "Bronya",
    options: ["Seele", "March 7th", "Bronya", "Silver Wolf"]
  },
  {
    img: "Dan_Heng_(BX-XL).webp",
    answer: "Dan Heng",
    options: ["Clara", "Asta", "Dan Heng", "Kafka"]
  }
];

let current = 0;
const imgEl = document.getElementById("character-img");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  const q = questions[current];
  imgEl.src = q.img;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt, q.answer);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    feedbackEl.textContent = "✅ ถูกต้อง! ตัวละครนี้คือ " + correct;
    feedbackEl.style.color = "#00ff90";
  } else {
    feedbackEl.textContent = "❌ ผิด ตัวนี้คือ " + correct;
    feedbackEl.style.color = "#ff5b5b";
  }

  
  const btns = document.querySelectorAll(".option-btn");
  btns.forEach(b => (b.disabled = true));
}

nextBtn.onclick = () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    imgEl.src = "";
    optionsEl.innerHTML = "";
    feedbackEl.textContent = "🎉 คุณตอบครบทุกข้อแล้ว!";
    nextBtn.style.display = "none";
  }
};


loadQuestion();




