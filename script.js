
const sorular = [
    {
        soru: "JavaScript'te Array nedir?",
        secenekler: [
            "Bir veri yapısıdır",
            "Bir stil dosyasıdır",
            "Bir HTML etiketi",
            "Bir sunucu türüdür"
        ],
        dogruCevap: 0,
        puan: 25
    },
    {
        soru: "CSS ne için kullanılır?",
        secenekler: [
            "Veritabanı yönetimi",
            "Sayfa stilini düzenlemek",
            "Sunucu kurmak",
            "API yazmak"
        ],
        dogruCevap: 1,
        puan: 25
    },
    {
        soru: "HTML'in görevi nedir?",
        secenekler: [
            "Sayfa yapısını oluşturmak",
            "Animasyon yapmak",
            "Veri işlemek",
            "Sunucu başlatmak"
        ],
        dogruCevap: 0,
        puan: 25
    },
    {
        soru: "Event Listener ne işe yarar?",
        secenekler: [
            "Sunucu dinler",
            "Kullanıcı etkileşimini yakalar",
            "CSS yükler",
            "Veritabanı siler"
        ],
        dogruCevap: 1,
        puan: 25
    }
];

// Değişkenler
let mevcutSoruIndex = 0;
let toplamPuan = 0;

// DOM Elementleri
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const scoreBoard = document.getElementById("score-board");
const finalScore = document.getElementById("final-score");

// Event Listener
startBtn.addEventListener("click", sinaviBaslat);

//Fonksiyonlar

// Sınavı başlatma
function sinaviBaslat() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    soruyuGoster();
}

// Mevcut soruyu ekrana getirme
function soruyuGoster() {

    const mevcutSoru = sorular[mevcutSoruIndex];

    questionText.textContent = mevcutSoru.soru;
    questionNumber.textContent = `Soru ${mevcutSoruIndex + 1}/${sorular.length}`;
    scoreBoard.textContent = `Puan: ${toplamPuan}`;

    optionsContainer.innerHTML = "";

    mevcutSoru.secenekler.forEach((secenek, index) => {

        const button = document.createElement("button");
        button.textContent = secenek;
        button.classList.add("option-btn");

        button.addEventListener("click", function () {
            cevabiKontrolEt(index);
        });

        optionsContainer.appendChild(button);
    });
}

// Seçilen cevabı kontrol etme
function cevabiKontrolEt(secenekIndex) {

    const dogruIndex = sorular[mevcutSoruIndex].dogruCevap;

    if (secenekIndex === dogruIndex) {
        toplamPuan += sorular[mevcutSoruIndex].puan;
    }

    mevcutSoruIndex++;

    if (mevcutSoruIndex < sorular.length) {
        soruyuGoster();
    } else {
        sonucuGoster();
    }
}

// Sonuç ekranını gösterme
function sonucuGoster() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.textContent = toplamPuan;
}
