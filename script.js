const questionBank = [
    {"q": "كيف تستعيد طاقتك بعد أسبوع عمل متعب؟", "a": ["الخروج مع مجموعة كبيرة", "البقاء في المنزل", "مزيج بينهما"], "score": [3, 1, 2]},
    {"q": "عند حدوث أزمة، ما هو تصرفك؟", "a": ["تخطيط منطقي", "اتباع الحدس", "مشاورة الآخرين"], "score": [3, 1, 2]},
    {"q": "هل تسامح من يخطئ في حقك؟", "a": ["نعم بسرعة", "لا أسامح أبداً", "حسب الموقف"], "score": [1, 3, 2]},
    {"q": "كيف ترى أهدافك المستقبلية؟", "a": ["أسعى للقيادة", "أفضل راحة البال", "أنتظر الفرصة"], "score": [3, 1, 2]},
    {"q": "إذا طلب صديق نصيحة، كيف ترد؟", "a": ["حل عملي", "مواساة عاطفية", "تحليل دقيق"], "score": [3, 1, 2]},
    {"q": "كيف تتعامل مع النقد؟", "a": ["أتقبله", "أدافع عن نفسي", "لا أهتم"], "score": [2, 3, 1]},
    {"q": "ما البيئة التي تزيد إبداعك؟", "a": ["بيئة تنافسية", "بيئة هادئة", "بيئة مرنة"], "score": [3, 1, 2]},
    {"q": "كيف تصف روتينك؟", "a": ["مخطط بدقة", "عفوي جداً", "مخطط للمهام الهامة"], "score": [3, 1, 2]},
    {"q": "ماذا تفعل إذا رأيت شخصاً حزيناً؟", "a": ["أتدخل للمساعدة", "أتركه لخصوصيته", "كلمة طيبة"], "score": [3, 1, 2]},
    {"q": "هل تحب المغامرة؟", "a": ["أعشقها", "أفضل الأمان", "مغامرة مدروسة"], "score": [3, 1, 2]},
    {"q": "كيف تدير غضبك؟", "a": ["أعبر بقوة", "أصمت", "أواجه ببرود"], "score": [3, 1, 2]},
    {"q": "ما مدى اهتمامك بالمظهر؟", "a": ["مهتم جداً", "أفضل الراحة", "اهتمام معتدل"], "score": [3, 1, 2]},
    {"q": "المال أم الشغف؟", "a": ["المال", "الشغف", "توازن بينهما"], "score": [3, 1, 2]},
    {"q": "كيف تصف أصدقاءك؟", "a": ["دائرة واسعة", "دائرة ضيقة", "توازن"], "score": [3, 1, 2]},
    {"q": "هل تؤمن بالتحليل الرقمي؟", "a": ["نعم بشدة", "لا أؤمن", "ربما"], "score": [3, 1, 2]}
];

let activeQuestions = [];
let currentQ = 0;
let totalScore = 0;

function startQuiz() {
    activeQuestions = [...questionBank].sort(() => 0.5 - Math.random()).slice(0, 15);
    currentQ = 0;
    totalScore = 0;
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-area").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    document.getElementById("q-counter").innerText = `سؤال ${currentQ + 1} من 15`;
    document.getElementById("question-text").innerText = activeQuestions[currentQ].q;
    let optBox = document.getElementById("options-area");
    optBox.innerHTML = "";
    
    activeQuestions[currentQ].a.forEach((opt, index) => {
        let btn = document.createElement("button");
        btn.innerText = opt;
        btn.className = "btn-neon";
        btn.onclick = () => {
            totalScore += activeQuestions[currentQ].score[index];
            currentQ++;
            currentQ < 15 ? showQuestion() : showResult();
        };
        optBox.appendChild(btn);
    });
}

function showResult() {
    document.getElementById("quiz-area").classList.add("hidden");
    document.getElementById("result-area").classList.remove("hidden");
    
    let zodiacs = ["برج الحمل", "برج الثور", "برج الجوزاء", "برج السرطان", "برج الأسد", "برج العذراء", "برج الميزان", "برج العقرب", "برج القوس", "برج الجدي", "برج الدلو", "برج الحوت"];
    // نختار البرج بناءً على الـ score (معادلة دقيقة)
    let index = Math.floor((totalScore / 45) * zodiacs.length);
    let finalZodiac = zodiacs[Math.min(index, 11)];
    
    document.getElementById("res-zodiac").innerText = finalZodiac;
    document.getElementById("res-type").innerText = "تم التحليل بدقة";
    document.getElementById("res-traits").innerText = "بناءً على إجاباتك، أنت تمتلك سمات هذا البرج.";
    
    localStorage.setItem("userResult", JSON.stringify({zodiac: finalZodiac}));
}

window.onload = () => {
    const saved = localStorage.getItem("userResult");
    if(saved) {
        let data = JSON.parse(saved);
        document.getElementById("start-area").style.display = "none";
        document.getElementById("result-area").classList.remove("hidden");
        document.getElementById("res-zodiac").innerText = data.zodiac;
    }
};

function resetQuiz() {
    localStorage.removeItem("userResult");
    location.reload();
}