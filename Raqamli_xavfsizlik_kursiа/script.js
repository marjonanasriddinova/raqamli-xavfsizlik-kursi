
const lessons = {
    1: {
        title: "🔐 Parol va akkaunt xavfsizligi",
         image: "images/module1.jpg",
        text: "Kuchli parol akkauntingizni begona shaxslardan himoya qilishga yordam beradi.",

        points: [
            "Uzun va taxmin qilish qiyin parol tanlang.",
            "Har bir akkaunt uchun alohida parol ishlating.",
            "Ikki bosqichli himoyani yoqing.",
            "Parolingizni boshqa odamlarga bermang."
        ],

        example: "Masalan, bir xil parolni barcha saytlarda ishlatish xavfli. Har bir akkaunt uchun alohida parol tanlash xavfsizlikni oshiradi.",

        task: "Kuchli parolning 5 ta xususiyatini yozing va nima uchun muhimligini tushuntiring.",

        image: "images/module1.jpg",
        video: ""
    },

    2: {
        title: "🎣 Phishing va internet firibgarligi",
         image: "images/module2.png",
        text: "Phishing — foydalanuvchini aldab, uning maxfiy ma'lumotlarini olishga qaratilgan internet firibgarligi.",

        points: [
            "Noma'lum havolalarni ochishga shoshilmang.",
            "Xabar yuboruvchisini tekshiring.",
            "Shubhali xabarlarga parol yoki kod yubormang.",
            "Shubhali xabar haqida mas'ul shaxsga xabar bering."
        ],

        example: "Sizga 'Tabriklaymiz, sovrin yutdingiz!' degan xabar keldi. Xabardagi noma'lum havolani ochishdan oldin uning manbasini tekshiring.",

        task: "Shubhali xabarni aniqlashda e'tibor beriladigan 3 ta belgini yozing.",

        image: "images/module2.jpg",
        video: ""
    },

    3: {
        title: "🔒 Shaxsiy ma'lumotlarni himoya qilish",
             image: "images/module3.jpg",
        text: "Shaxsiy ma'lumotlar — sizni aniqlashga yordam beradigan ma'lumotlardir.",

        points: [
            "Uy manzilingizni hammaga oshkor qilmang.",
            "Shaxsiy hujjatlaringiz rasmini begonalarga yubormang.",
            "Ijtimoiy tarmoqlardagi maxfiylik sozlamalarini tekshiring.",
            "Notanish insonlarga maxfiy kodlarni bermang."
        ],

        example: "Ijtimoiy tarmoqda surat joylashtirishdan oldin unda uy manzilingiz yoki shaxsiy hujjatingiz ko'rinmayotganini tekshiring.",

        task: "Internetda oshkor qilmaslik kerak bo'lgan 5 ta shaxsiy ma'lumotni yozing.",

        image: "images/module3.jpg",
        video: ""
    },

    4: {
        title: "🛡️ Qurilmalar va zararli dasturlardan himoyalanish",
         image: "images/module4.jpg",
        text: "Qurilmalar xavfsizligi — telefon, planshet va kompyuterdagi ma'lumotlarni zararli dasturlardan himoyalashdir.",

        points: [
            "Dasturlarni ishonchli manbalardan yuklab oling.",
            "Noma'lum havola va fayllarni ochmang.",
            "Operatsion tizim va dasturlarni yangilab boring.",
            "Antivirus va qurilmaning himoya vositalaridan foydalaning.",
            "Muhim ma'lumotlarning zaxira nusxasini saqlang."
        ],

        example: "Sizga noma'lum odamdan sovg'a haqidagi xabar va fayl yuborildi. Faylni ochishga shoshilmang, avval xabar manbasini tekshiring.",

        task: "Telefon yoki kompyuterni himoyalash uchun bajarilishi kerak bo'lgan 5 ta qoidani yozing.",

        image: "images/module4.jpg",
        video: ""
    }
};


const module3Questions = [
    {
        question: "Shaxsiy ma'lumot nima?",
        answers: ["Shaxsni aniqlashga yordam beruvchi ma'lumot", "Faqat ob-havo", "O‘yin", "Rasm"],
        correct: 0,
        explanation: "Shaxsiy ma'lumot shaxsni aniqlashi mumkin."
    },
    {
        question: "Maxfiylik sozlamalari nima uchun kerak?",
        answers: ["Ma'lumotni himoyalash", "Internetni o‘chirish", "Rasm chizish", "Telefonni tezlatish"],
        correct: 0,
        explanation: "Maxfiylik sozlamalari ma'lumotni boshqarishga yordam beradi."
    },
    {
        question: "Internetda manzilingizni hammaga berish to‘g‘rimi?",
        answers: ["Ha", "Yo‘q", "Faqat izohlarda", "Har doim"],
        correct: 1,
        explanation: "Manzil kabi ma'lumotlar maxfiy saqlanishi kerak."
    },
    {
        question: "Ijtimoiy tarmoq profilini qanday himoyalash mumkin?",
        answers: ["Maxfiylik sozlamalari", "Parolni hammaga aytish", "Ochiq qoldirish", "Barcha so‘rovlarni qabul qilish"],
        correct: 0,
        explanation: "Maxfiylik sozlamalari profilni himoyalashga yordam beradi."
    },
    {
        question: "Begona odam shaxsiy ma'lumot so‘rasa nima qilish kerak?",
        answers: ["Darhol yuborish", "Tekshirish va yubormaslik", "Barchasini aytish", "Parolni berish"],
        correct: 1,
        explanation: "Shaxsiy ma'lumotlarni begonalarga bermang."
    },
    {
        question: "Rasm joylashtirishdan oldin nima muhim?",
        answers: ["Undagi shaxsiy ma'lumotlarni tekshirish", "Darhol joylash", "Parolni qo‘shish", "Manzilni yozish"],
        correct: 0,
        explanation: "Rasmda shaxsiy ma'lumotlar bo‘lishi mumkin."
    },
    {
        question: "Raqamli iz nima?",
        answers: ["Internetdagi faoliyat izlari", "Faqat oyoq izi", "Kompyuter qurilmasi", "Telefon modeli"],
        correct: 0,
        explanation: "Internetdagi faoliyat raqamli iz qoldirishi mumkin."
    },
    {
        question: "Begona akkauntdan kelgan do‘stlik so‘roviga nima qilish kerak?",
        answers: ["Tekshirish", "Darhol qabul qilish", "Parol yuborish", "Manzil yuborish"],
        correct: 0,
        explanation: "Akkauntning haqiqiyligini tekshirish foydali."
    },
    {
        question: "Shaxsiy ma'lumotlarni himoyalash uchun qaysi usul foydali?",
        answers: ["Ma'lumotni cheklab ulashish", "Barchaga yuborish", "Parolni yozib qo‘yish", "Ochiq profil"],
        correct: 0,
        explanation: "Ma'lumotlarni cheklab ulashish xavfni kamaytiradi."
    },
    {
        question: "Internetda boshqalarning ma'lumotlarini tarqatishdan oldin nima qilish kerak?",
        answers: ["Ruxsat olish", "Darhol tarqatish", "O‘zgartirish", "Barchaga yuborish"],
        correct: 0,
        explanation: "Boshqalarning shaxsiy ma'lumotlarini ruxsatsiz tarqatmang."
    }
];

const module4Questions = [
    {
        question: "Zararli dastur nima?",
        answers: ["Qurilmaga zarar yetkazuvchi dastur", "Matn muharriri", "Rasm", "Internet"],
        correct: 0,
        explanation: "Zararli dastur qurilma yoki ma'lumotlarga zarar yetkazishi mumkin."
    },
    {
        question: "Antivirusning vazifasi nima?",
        answers: ["Rasm chizish", "Zararli dasturlarni aniqlash", "Internetni tezlatish", "Video montaj"],
        correct: 1,
        explanation: "Antivirus zararli dasturlarni aniqlashga yordam beradi."
    },
    {
        question: "Noma'lum faylni nima qilish kerak?",
        answers: ["Darhol ochish", "Tekshirish", "Barchaga yuborish", "Ishga tushirish"],
        correct: 1,
        explanation: "Noma'lum fayllarni tekshirish kerak."
    },
    {
        question: "Dasturlarni yangilash nima uchun muhim?",
        answers: ["Xavfsizlik uchun", "Xotirani to‘ldirish uchun", "Ekranni o‘chirish", "Rasm chizish"],
        correct: 0,
        explanation: "Yangilanishlar xavfsizlik kamchiliklarini tuzatishi mumkin."
    },
    {
        question: "Zaxira nusxa nima uchun kerak?",
        answers: ["Ma'lumotlarni tiklash", "Fayllarni o‘chirish", "Internetni uzish", "Dastur yaratish"],
        correct: 0,
        explanation: "Zaxira nusxa ma'lumotlarni qayta tiklashga yordam beradi."
    },
    {
        question: "Qurilma xavfsizligida qaysi usul foydali?",
        answers: ["Yangilanishlarni o‘rnatish", "Noma'lum fayllarni ochish", "Parolni tarqatish", "Himoyani o‘chirish"],
        correct: 0,
        explanation: "Yangilanishlar qurilma xavfsizligini yaxshilaydi."
    },
    {
        question: "Antivirus ogohlantirsa nima qilish kerak?",
        answers: ["Ogohlantirishni e'tiborsiz qoldirish", "Tekshirish va tavsiyalarni bajarish", "Faylni hammaga yuborish", "Himoyani o‘chirish"],
        correct: 1,
        explanation: "Antivirus tavsiyalariga amal qilish kerak."
    },
    {
        question: "Zaxira nusxani qayerda saqlash mumkin?",
        answers: ["Ishonchli tashqi yoki bulutli xotirada", "Faqat noma'lum chatda", "Ochiq sahifada", "Faqat vaqtinchalik papkada"],
        correct: 0,
        explanation: "Ishonchli zaxira saqlash joyidan foydalaning."
    },
    {
        question: "Noma'lum dasturga qanday munosabatda bo‘lish kerak?",
        answers: ["Ishonib o‘rnatish", "Manbasini tekshirish", "Parol berish", "Barchaga tarqatish"],
        correct: 1,
        explanation: "Dastur manbasini tekshirish kerak."
    },
    {
        question: "Qurilma xavfsizligini oshirish uchun nima qilish kerak?",
        answers: ["Yangilash, himoya va zaxira nusxa", "Himoyani o‘chirish", "Noma'lum fayl ochish", "Parolni tarqatish"],
        correct: 0,
        explanation: "Bir nechta himoya usullaridan birgalikda foydalanish foydali."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;
let questionTime = 30;
let timerInterval = null;


function openModule(number) {
    window.currentModule = number;
    const lesson = lessons[number];

    document.getElementById("lesson-title").textContent = lesson.title;
    document.getElementById("lesson-text").textContent = lesson.text;

    const content = document.getElementById("lesson-content");

    const moduleImages = {
        1: "images/module1.jpg",
        2: "images/module2.png",
        3: "images/module3.jpg",
        4: "images/module4.jpg"
    };

   const moduleVideos = {
    1: "https://www.youtube.com/embed/BBt0lBldnLQ",
    2: "https://www.youtube.com/embed/-D4bF_abT94",
    3: "",
    4: "https://www.youtube.com/embed/rOC7-_NLJZc"
};

    function getYoutubeEmbed(url) {
        if (!url) return "";

        try {
            const parsedUrl = new URL(url);
            let videoId = "";

            if (parsedUrl.hostname.includes("youtu.be")) {
                videoId = parsedUrl.pathname.split("/")[1];
            } else if (parsedUrl.pathname.includes("/embed/")) {
                videoId = parsedUrl.pathname.split("/embed/")[1];
            } else {
                videoId = parsedUrl.searchParams.get("v");
            }

            if (!videoId) return "";

            return `https://www.youtube.com/embed/${videoId}`;
        } catch (error) {
            return "";
        }
    }

    const videoEmbed = getYoutubeEmbed(moduleVideos[number]);

    content.innerHTML = `
        <div class="lesson-image-box">
            <img src="${moduleImages[number]}"
                 alt="${lesson.title}"
                 class="lesson-image">
        </div>

        <h3>📌 Darsning asosiy qoidalari</h3>

        <ul>
            ${lesson.points.map(point => `<li>${point}</li>`).join("")}
        </ul>

        <h3>🎥 Video dars</h3>

        ${
            videoEmbed
            ? `<div class="video-box">
                <iframe
                    src="${videoEmbed}"
                    title="Video dars"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>
            </div>`
            : `<p class="video-message">
                📹 Ushbu modul uchun video dars hali joylashtirilmagan.
            </p>`
        }

        <h3>✏️ Amaliy topshiriq</h3>
        <p>${lesson.task}</p>
    `;

    const questionSets = {
        1: module1Questions,
        2: module2Questions,
        3: module3Questions,
        4: module4Questions
    };

    window.activeQuestions = questionSets[number];

    document.getElementById("quiz").hidden = false;

    currentQuestion = 0;
    score = 0;

    showQuestion();

    document.getElementById("lesson").scrollIntoView({
        behavior: "smooth"
    });
}

function showQuestion() {
    answered = false;

   const q = (window.activeQuestions || questions)[currentQuestion];
    document.getElementById("question-number").textContent =
       `Savol ${currentQuestion + 1} / ${(window.activeQuestions || questions).length}`;

    document.getElementById("question").textContent = q.question;
    document.getElementById("feedback").textContent = "";
    document.getElementById("result").textContent = "";
    document.getElementById("next-button").hidden = true;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.className = "answer-option";
        button.onclick = () => checkAnswer(index);
        answers.appendChild(button);
    });
    startTimer();
}

function checkAnswer(index) {
    if (answered) return;

    answered = true;

   const q = (window.activeQuestions || questions)[currentQuestion];
    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach(button => button.disabled = true);

    if (index === q.correct) {
        score++;
        document.getElementById("feedback").textContent =
            "✅ To‘g‘ri javob! " + q.explanation;
    } else {
        document.getElementById("feedback").textContent =
            "❌ Noto‘g‘ri javob. " + q.explanation;
    }

    document.getElementById("next-button").hidden = false;
}

function nextQuestion() {
    clearInterval(timerInterval);
    currentQuestion++;

    if (currentQuestion < window.activeQuestions.length) {
        showQuestion();
    } else {
        document.getElementById("question-number").textContent =
            "Test yakunlandi!";

        document.getElementById("question").textContent = "";
        document.getElementById("answers").innerHTML = "";
        document.getElementById("feedback").textContent = "";
        document.getElementById("next-button").hidden = true;

        const totalQuestions = window.activeQuestions.length;

        const scoreOutOf5 = score / totalQuestions * 5;

        saveModuleResult(window.currentModule, scoreOutOf5);

        document.getElementById("result").textContent =
            `Natijangiz: ${score} / ${totalQuestions} ta to‘g‘ri javob. ` +
            `Baho: ${scoreOutOf5.toFixed(1)} / 5 ball`;
    }
}

function saveModuleResult(moduleNumber, correctAnswers) {
    const studentName = localStorage.getItem("studentName");

    if (!studentName) {
        alert("Avval ism-familiyangizni kiriting!");
        return;
    }

    moduleResults[moduleNumber] = correctAnswers;

    let allResults = JSON.parse(
        localStorage.getItem("allStudentResults") || "[]"
    );

    let student = allResults.find(
        item => item.name === studentName
    );

    if (!student) {
        student = {
            name: studentName,
            results: {}
        };

        allResults.push(student);
    }

    student.results[moduleNumber] = correctAnswers;

    localStorage.setItem(
        "allStudentResults",
        JSON.stringify(allResults)
    );

    localStorage.setItem(
        "moduleResults",
        JSON.stringify(moduleResults)
    );

    updateProgress();
}

function updateProgress() {
    const completed = Object.keys(moduleResults).length;

    const totalScore = Object.values(moduleResults)
        .reduce((sum, value) => sum + Number(value), 0);

    const average = completed === 0
        ? 0
        : Math.round(totalScore / (completed * 5) * 100);

    const progress = Math.round(completed / 4 * 100);

    document.getElementById("completed-count").textContent = completed;
    document.getElementById("total-score").textContent = totalScore.toFixed(1);
    document.getElementById("average-score").textContent = average + "%";

    document.getElementById("progress-fill").style.width =
        progress + "%";

    document.getElementById("progress-text").textContent =
        progress + "% bajarildi";

    const results = document.getElementById("module-results");

    results.innerHTML = "";

    for (let i = 1; i <= 4; i++) {
        const value = moduleResults[i];

        const item = document.createElement("div");
        item.className = "result-item";

        item.textContent = value === undefined
            ? `${i}-modul: Hali yakunlanmagan`
            : `${i}-modul: ${Number(value).toFixed(1)}/5 ball`;

        results.appendChild(item);
    }
}

function resetProgress() {
    const confirmed = confirm(
        "Barcha saqlangan natijalarni o‘chirmoqchimisiz?"
    );

    if (!confirmed) return;

    moduleResults = {};

    localStorage.removeItem("moduleResults");

    updateProgress();
}

updateProgress();

// 8-DARS: FOYDALANUVCHI FIKR-MULOHAZASI

const susStatements = [
    "Men ushbu kursdan tez-tez foydalanishni xohlardim.",
    "Kursdan foydalanish menga keraksiz darajada murakkab tuyuldi.",
    "Kursdan foydalanish oson deb hisoblayman.",
    "Ushbu kursdan foydalanish uchun texnik yordam kerak bo'ladi.",
    "Kursning turli bo'limlari bir-biriga yaxshi bog'langan.",
    "Kursda juda ko'p nomuvofiqliklar mavjud.",
    "Ko'pchilik ushbu kursni tez o'rganib olishi mumkin.",
    "Kursdan foydalanish noqulay deb hisoblayman.",
    "Kursdan foydalanishda o'zimni ishonchli his qildim.",
    "Kursdan foydalanishdan oldin ko'p narsalarni o'rganishim kerak edi."
];

// SUS savollarini sahifaga chiqarish

const susContainer = document.getElementById("sus-questions");

susStatements.forEach((statement, index) => {
    const item = document.createElement("div");
    item.className = "sus-item";

    const question = document.createElement("p");
    question.textContent = `${index + 1}. ${statement}`;

    const select = document.createElement("select");
    select.name = `sus-${index + 1}`;
    select.required = true;

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Bahoni tanlang";
    select.appendChild(placeholder);

    for (let i = 1; i <= 5; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        select.appendChild(option);
    }

    item.appendChild(question);
    item.appendChild(select);
    susContainer.appendChild(item);
});


// FIKR-MULOHAZALARNI SAQLASH

document.getElementById("feedback-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const feedback = {
        name: document.getElementById("student-name").value,
        rating: document.getElementById("course-rating").value,
        message: document.getElementById("feedback-message").value,
        date: new Date().toLocaleDateString("uz-UZ")
    };

    let feedbackList = JSON.parse(
        localStorage.getItem("courseFeedback") || "[]"
    );

    feedbackList.push(feedback);

    localStorage.setItem(
        "courseFeedback",
        JSON.stringify(feedbackList)
    );

    document.getElementById("feedback-status").textContent =
        "✅ Fikringiz muvaffaqiyatli saqlandi! Rahmat.";

    this.reset();
});


// SUS SO'ROVNOMASI NATIJASINI HISOBLASH

document.getElementById("sus-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let total = 0;

    for (let i = 0; i < 10; i++) {

        const answer = Number(
            document.querySelector(`[name="sus-${i + 1}"]`).value
        );

        // Toq savollar: javob - 1
        // Juft savollar: 5 - javob

        if (i % 2 === 0) {
            total += answer - 1;
        } else {
            total += 5 - answer;
        }
    }

    const susScore = total * 2.5;

    localStorage.setItem(
        "susResult",
        JSON.stringify({
            score: susScore,
            date: new Date().toLocaleDateString("uz-UZ")
        })
    );

    let interpretation = "";

    if (susScore >= 80) {
        interpretation = "Juda yaxshi foydalanish qulayligi.";
    } else if (susScore >= 68) {
        interpretation = "Yaxshi foydalanish qulayligi.";
    } else if (susScore >= 50) {
        interpretation = "Yaxshilash talab etiladi.";
    } else {
        interpretation = "Kurs dizaynini qayta ko'rib chiqish kerak.";
    }

    document.getElementById("sus-result").textContent =
        `SUS natijasi: ${susScore} / 100. ${interpretation}`;
});
function showTeacherResults() {
    const container = document.getElementById("teacher-results");

    const completed = Object.keys(moduleResults).length;
    const totalScore = Object.values(moduleResults)
        .reduce((sum, value) => sum + value, 0);

    container.innerHTML = `
        <h3>📊 O‘quvchilar natijalari</h3>
        <div class="teacher-result-card">
            <p>Yakunlangan modullar: <b>${completed}/4</b></p>
            <p>Jami to‘g‘ri javoblar: <b>${totalScore}</b></p>
        </div>
    `;

    for (let i = 1; i <= 4; i++) {
        const result = moduleResults[i];

        container.innerHTML += `
            <div class="teacher-result-card">
                <b>${i}-modul</b>
                <p>${result === undefined
                    ? "Hali yakunlanmagan"
                    : result + "/5 ta to‘g‘ri javob"}
                </p>
            </div>
        `;
    }
}
function showFeedback() {
    const container = document.getElementById("teacher-results");
    const feedbackList = JSON.parse(
        localStorage.getItem("courseFeedback") || "[]"
    );

    container.innerHTML = "<h3>💬 O‘quvchilar fikrlari</h3>";

    if (feedbackList.length === 0) {
        container.innerHTML += "<p>Hozircha fikrlar mavjud emas.</p>";
        return;
    }

    feedbackList.forEach((item, index) => {
        container.innerHTML += `
            <div class="teacher-result-card">
                <b>${index + 1}. ${item.name}</b>
                <p>Bahosi: ${item.rating}/5</p>
                <p>Fikri: ${item.message}</p>
                <small>Sana: ${item.date}</small>
            </div>
        `;
    });
}

function showSusResult() {
    const container = document.getElementById("teacher-results");
    const result = JSON.parse(localStorage.getItem("susResult") || "null");

    container.innerHTML = "<h3>📋 SUS so‘rovnomasi natijasi</h3>";

    if (!result) {
        container.innerHTML += "<p>Hozircha SUS natijasi mavjud emas.</p>";
        return;
    }

    container.innerHTML += `
        <div class="teacher-result-card">
            <h2>${result.score}/100</h2>
            <p>SUS bahosi</p>
            <small>Sana: ${result.date}</small>
        </div>
    `;
}
function startCourse() {
    const name = document.getElementById("student-name").value.trim();

    if (name === "") {
        document.getElementById("registration-message").textContent =
            "Iltimos, ism va familiyangizni kiriting!";
        return;
    }

    localStorage.setItem("studentName", name);

    document.getElementById("registration-message").textContent =
        "Xush kelibsiz, " + name + "! Kursni boshlashingiz mumkin. 🎉";
}
function showAllStudents() {
    const container = document.getElementById("teacher-results");

    const students = JSON.parse(
        localStorage.getItem("allStudentResults") || "[]"
    );

    container.innerHTML = "<h3>👩‍🎓 Barcha o‘quvchilar natijalari</h3>";

    if (students.length === 0) {
        container.innerHTML += "<p>Hozircha o‘quvchilar mavjud emas.</p>";
        return;
    }

    students.forEach(student => {
        const results = student.results || {};

        const m1 = Number(results[1] || 0);
        const m2 = Number(results[2] || 0);
        const m3 = Number(results[3] || 0);
        const m4 = Number(results[4] || 0);

        const total = m1 + m2 + m3 + m4;

        container.innerHTML += `
            <div class="teacher-result-card">
                <h3>${student.name}</h3>
                <p>1-modul: ${m1.toFixed(1)}/5</p>
                <p>2-modul: ${m2.toFixed(1)}/5</p>
                <p>3-modul: ${m3.toFixed(1)}/5</p>
                <p>4-modul: ${m4.toFixed(1)}/5</p>
                <p><b>Jami natija: ${total.toFixed(1)}/20 ball</b></p>
            </div>
        `;
    });
}
function generateCertificate() {
    const studentName = localStorage.getItem("studentName");

    const resultBox = document.getElementById("certificate-result");

    if (!studentName) {
        resultBox.textContent = "Avval kursga ro‘yxatdan o‘ting!";
        return;
    }

    const allResults = JSON.parse(
        localStorage.getItem("allStudentResults") || "[]"
    );

    const student = allResults.find(
        item => item.name === studentName
    );

    if (!student || !student.results) {
        resultBox.textContent =
            "Test natijalari topilmadi. Iltimos, testlarni tekshiring.";
        return;
    }

    const results = student.results;

    const moduleNumbers = [1, 2, 3, 4];

    const completed = moduleNumbers.every(number =>
        results[number] !== undefined &&
        results[number] !== null &&
        !isNaN(Number(results[number]))
    );

    if (!completed) {
        resultBox.textContent =
            "Sertifikat olish uchun 4 ta modulning barchasini yakunlang.";
        return;
    }

    const total = moduleNumbers.reduce(
        (sum, number) => sum + Number(results[number]), 0
    );

    if (total < 12) {
        resultBox.textContent =
            "Sertifikat olish uchun kamida 12 ball to‘plash kerak.";
        return;
    }

    const date = new Date().toLocaleDateString("uz-UZ");

    resultBox.innerHTML = `
        <div class="certificate" id="certificate">
            <h2>🏆 SERTIFIKAT</h2>
            <h3>RAQAMLI XAVFSIZLIK KURSI</h3>
            <p>Ushbu sertifikat</p>
            <h2>${studentName}</h2>
            <p>kursning 4 ta modulini muvaffaqiyatli yakunlagani uchun berildi.</p>
            <h3>Natija: ${total}/20 ball</h3>
            <p>Sana: ${date}</p>
            <p>Sertifikat raqami: RS-${Date.now()}</p>
        </div>

        <button onclick="window.print()">
            🖨️ Sertifikatni PDF shaklida saqlash
        </button>
    `;
}
function startTimer() {
    clearInterval(timerInterval);

    questionTime = 30;

    const timer = document.getElementById("timer");

    if (!timer) return;

    timer.textContent = "⏳ Qolgan vaqt: " + questionTime + " soniya";

    timerInterval = setInterval(() => {
        questionTime--;

        timer.textContent =
            "⏳ Qolgan vaqt: " + questionTime + " soniya";

        if (questionTime <= 0) {
            clearInterval(timerInterval);

            if (!answered) {
                answered = true;

                document.getElementById("feedback").textContent =
                    "Vaqt tugadi!";

                document.getElementById("next-button").hidden = false;
            }
        }
    }, 1000);
}