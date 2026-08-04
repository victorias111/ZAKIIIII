// ======================================
// KALKULATOR UMUR & UMUR MENTAL
// script.js - PART 1
// ======================================

// ============================
// ELEMENT
// ============================

const birthDate = document.getElementById("birthDate");
const calculateAge = document.getElementById("calculateAge");

const ageResult = document.getElementById("ageResult");

const years = document.getElementById("years");
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");

const birthdayName = document.getElementById("birthdayName");
const zodiac = document.getElementById("zodiac");
const generation = document.getElementById("generation");
const nextBirthday = document.getElementById("nextBirthday");

const mentalForm = document.getElementById("mentalForm");
const progressBar = document.getElementById("progressBar");
const submitMental = document.getElementById("submitMental");

const mentalResult = document.getElementById("mentalResult");
const realAge = document.getElementById("realAge");
const mentalAge = document.getElementById("mentalAge");
const category = document.getElementById("category");
const analysisText = document.getElementById("analysisText");

// ===================================
// DATA QUIZ
// ===================================

const questions = [

{
question:"Saat memiliki waktu luang kamu lebih suka...",
answers:[
{text:"Main game seharian",score:10},
{text:"Nonton film",score:18},
{text:"Belajar hal baru",score:32},
{text:"Mengurus pekerjaan",score:40}
]
},

{
question:"Jika mendapat uang mendadak...",
answers:[
{text:"Langsung dihabiskan",score:10},
{text:"Belanja seperlunya",score:20},
{text:"Ditabung",score:30},
{text:"Investasi",score:40}
]
},

{
question:"Saat ada masalah...",
answers:[
{text:"Panik",score:10},
{text:"Curhat",score:20},
{text:"Berpikir tenang",score:30},
{text:"Mencari solusi logis",score:40}
]
},

{
question:"Kamu lebih suka...",
answers:[
{text:"Bermain",score:10},
{text:"Hangout",score:20},
{text:"Membaca",score:30},
{text:"Diskusi",score:40}
]
},

{
question:"Bangun pagi biasanya...",
answers:[
{text:"Sulit sekali",score:10},
{text:"Kadang telat",score:20},
{text:"Tepat waktu",score:30},
{text:"Selalu lebih awal",score:40}
]
},

{
question:"Saat antre...",
answers:[
{text:"Kesal",score:10},
{text:"Main HP",score:20},
{text:"Sabar",score:30},
{text:"Memanfaatkan waktu",score:40}
]
},

{
question:"Keputusan biasanya...",
answers:[
{text:"Impulsif",score:10},
{text:"Ikut teman",score:20},
{text:"Dipikir dulu",score:30},
{text:"Analisis matang",score:40}
]
},

{
question:"Jika gagal...",
answers:[
{text:"Menyerah",score:10},
{text:"Sedih beberapa hari",score:20},
{text:"Belajar dari kesalahan",score:30},
{text:"Langsung menyusun strategi baru",score:40}
]
},

{
question:"Tentang masa depan...",
answers:[
{text:"Tidak dipikirkan",score:10},
{text:"Kadang dipikir",score:20},
{text:"Punya rencana",score:30},
{text:"Punya target jelas",score:40}
]
},

{
question:"Saat bekerja dalam tim...",
answers:[
{text:"Menunggu arahan",score:10},
{text:"Mengikuti mayoritas",score:20},
{text:"Aktif membantu",score:30},
{text:"Memimpin tim",score:40}
]
}

];

// ===================================
// HARI
// ===================================

const dayNames=[
"Minggu",
"Senin",
"Selasa",
"Rabu",
"Kamis",
"Jumat",
"Sabtu"
];

// ===================================
// GENERASI
// ===================================

function getGeneration(year){

if(year>=2013) return "Gen Alpha";

if(year>=1997) return "Gen Z";

if(year>=1981) return "Milenial";

if(year>=1965) return "Gen X";

if(year>=1946) return "Baby Boomer";

return "Silent Generation";

}

// ===================================
// ZODIAK
// ===================================

function getZodiac(day,month){

const zodiacs=[

["Capricorn",20],
["Aquarius",19],
["Pisces",21],
["Aries",20],
["Taurus",21],
["Gemini",21],
["Cancer",23],
["Leo",23],
["Virgo",23],
["Libra",23],
["Scorpio",22],
["Sagitarius",22],
["Capricorn",31]

];

return day<zodiacs[month-1][1]
?zodiacs[month-1][0]
:zodiacs[month][0];

}

// ===================================
// ULANG TAHUN BERIKUTNYA
// ===================================

function getNextBirthday(date){

const today=new Date();

const next=new Date(
today.getFullYear(),
date.getMonth(),
date.getDate()
);

if(next<today){

next.setFullYear(today.getFullYear()+1);

}

const diff=next-today;

const days=Math.ceil(diff/(1000*60*60*24));

return days+" hari lagi";

}

// ===================================
// HITUNG UMUR
// ===================================

calculateAge.addEventListener("click",()=>{

if(!birthDate.value){

alert("Masukkan tanggal lahir.");

return;

}

const birth=new Date(birthDate.value);

const now=new Date();

let age=now.getFullYear()-birth.getFullYear();

const month=now.getMonth()-birth.getMonth();

if(month<0 || (month===0 && now.getDate()<birth.getDate())){

age--;

}

const diff=now-birth;

const totalDays=Math.floor(diff/(1000*60*60*24));

const totalHours=Math.floor(diff/(1000*60*60));

const totalMinutes=Math.floor(diff/(1000*60));

years.innerHTML=age+" Tahun";
days.innerHTML=totalDays.toLocaleString();
hours.innerHTML=totalHours.toLocaleString();
minutes.innerHTML=totalMinutes.toLocaleString();

birthdayName.innerHTML=dayNames[birth.getDay()];

zodiac.innerHTML=getZodiac(
birth.getDate(),
birth.getMonth()+1
);

generation.innerHTML=getGeneration(
birth.getFullYear()
);

nextBirthday.innerHTML=getNextBirthday(
birth
);

realAge.innerHTML=age+" Tahun";

ageResult.classList.remove("hidden");

});
// ======================================
// PART 2
// QUIZ UMUR MENTAL
// ======================================

// ============================
// TAMPILKAN SOAL
// ============================

function renderQuestions() {

    mentalForm.innerHTML = "";

    questions.forEach((q, index) => {

        const div = document.createElement("div");
        div.className = "question";

        let html = `
            <h4>${index + 1}. ${q.question}</h4>
        `;

        q.answers.forEach((answer, i) => {

            html += `
                <label>
                    <input
                        type="radio"
                        name="q${index}"
                        value="${answer.score}">
                    ${answer.text}
                </label>
            `;

        });

        div.innerHTML = html;

        mentalForm.appendChild(div);

    });

    updateProgress();

}

renderQuestions();

// ============================
// PROGRESS BAR
// ============================

function updateProgress() {

    const answered = document.querySelectorAll(
        '#mentalForm input[type="radio"]:checked'
    ).length;

    const percent = (answered / questions.length) * 100;

    progressBar.style.width = percent + "%";

}

mentalForm.addEventListener("change", updateProgress);

// ============================
// HITUNG SKOR
// ============================

function calculateMentalAge(score) {

    if (score <= 120) return 12;

    if (score <= 170) return 16;

    if (score <= 220) return 20;

    if (score <= 270) return 25;

    if (score <= 320) return 30;

    if (score <= 360) return 40;

    return 55;

}

// ============================
// KATEGORI
// ============================

function getCategory(age) {

    if (age <= 15)
        return "Anak-anak";

    if (age <= 20)
        return "Remaja";

    if (age <= 30)
        return "Dewasa Muda";

    if (age <= 45)
        return "Dewasa";

    return "Sangat Dewasa";

}

// ============================
// ANALISIS
// ============================

function getAnalysis(age) {

    if (age <= 15)
        return "Kepribadianmu ceria, spontan, dan penuh rasa ingin tahu. Kamu cenderung menikmati hidup tanpa terlalu banyak memikirkan beban.";

    if (age <= 20)
        return "Kamu masih memiliki jiwa muda, kreatif, mudah bergaul, dan senang mencoba hal-hal baru.";

    if (age <= 30)
        return "Kamu cukup matang dalam mengambil keputusan tetapi tetap fleksibel dan terbuka terhadap pengalaman baru.";

    if (age <= 45)
        return "Kamu berpikir logis, bertanggung jawab, dan mampu mengendalikan emosi dengan baik.";

    return "Kamu memiliki pola pikir yang sangat matang, tenang menghadapi masalah, dan cenderung menjadi tempat orang lain meminta saran.";

}

// ============================
// SUBMIT
// ============================

submitMental.addEventListener("click", () => {

    const checked = document.querySelectorAll(
        '#mentalForm input[type="radio"]:checked'
    );

    if (checked.length < questions.length) {

        alert("Jawab semua pertanyaan terlebih dahulu.");

        return;

    }

    let totalScore = 0;

    checked.forEach(item => {

        totalScore += Number(item.value);

    });

    const age = calculateMentalAge(totalScore);

    mentalAge.textContent = age + " Tahun";

    category.textContent = getCategory(age);

    analysisText.textContent = getAnalysis(age);

    mentalResult.classList.remove("hidden");

    mentalResult.scrollIntoView({

        behavior: "smooth"

    });

    // Chart akan dibuat di Part 3
    if (typeof drawChart === "function") {

        drawChart(age);

    }

});
// ======================================
// PART 3
// CHART & SHARE
// ======================================

let chart = null;

// ============================
// DRAW CHART
// ============================

function drawChart(mental) {

    const real = parseInt(realAge.textContent);

    const ctx = document
        .getElementById("mentalChart")
        .getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [

                "Umur Asli",

                "Umur Mental"

            ],

            datasets: [{

                label: "Perbandingan",

                data: [

                    real,

                    mental

                ],

                borderWidth: 2,
                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}

// ============================
// SHARE
// ============================

const shareResult =
document.getElementById("shareResult");

shareResult.addEventListener("click", async () => {

    const text = `

🧠 Hasil Tes Umur Mental

Umur Asli : ${realAge.textContent}

Umur Mental : ${mentalAge.textContent}

Kategori : ${category.textContent}

`;

    if (navigator.share) {

        try {

            await navigator.share({

                title: "Tes Umur Mental",

                text: text

            });

        } catch (e) {}

    } else {

        navigator.clipboard.writeText(text);

        alert("Hasil berhasil disalin.");

    }

});