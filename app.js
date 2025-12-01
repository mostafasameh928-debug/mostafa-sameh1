let userScore = 0;
let computerScore = 0;
const WINNING_SCORE = 10;
let gameIsOver = false;
// مصفوفة لتخزين نتائج الجولات
const gameHistory = [];
const HISTORY_LIMIT = 7; // عرض آخر 7 جولات فقط

// عناصر الواجهة
const userScore_span = document.getElementById("user-score");
const computerScore_span = document.getElementById("computer-score");
const result_p = document.querySelector(".result > p");
const rock_div = document.getElementById("r");
const paper_div = document.getElementById("p");
const scissors_div = document.getElementById("s");
const historyLog_ul = document.getElementById("history-log"); // العنصر الجديد لسجل الجولات

// ** 1. الحصول على اختيار الكمبيوتر **
function getComputerChoice() {
    const choices = ['r', 'p', 's'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

// ** 2. ترجمة الاختيار لعرضه على الشاشة **
function convertToWord(letter) {
    if (letter === "r") return "حجر 🪨";
    if (letter === "p") return "ورقة 📄";
    return "مقص ✂️";
}

// ** دالة لتحديث سجل الجولات **
function updateHistoryLog() {
    // إفراغ القائمة الحالية
    historyLog_ul.innerHTML = '';

    // عرض آخر عدد من الجولات (من الأحدث للأقدم)
    const recentHistory = gameHistory.slice(-HISTORY_LIMIT).reverse();

    recentHistory.forEach(item => {
        const li = document.createElement('li');
        // إضافة فئة لونية بناءً على النتيجة
        li.className = `history-${item.result}`;
        li.textContent = item.message;
        historyLog_ul.appendChild(li);
    });
}

// ** دالة لإنهاء اللعبة والتحقق من حد الفوز **
function checkGameOver() {
    if (userScore === WINNING_SCORE) {
        result_p.innerHTML = `**انتهت اللعبة! أنت الفائز! 🏆**`;
        gameIsOver = true;
    } else if (computerScore === WINNING_SCORE) {
        result_p.innerHTML = `**انتهت اللعبة! الكمبيوتر هو الفائز. 🙁**`;
        gameIsOver = true;
    }

    if (gameIsOver) {
        document.getElementById("action-message").innerHTML = "انتهت السلسلة. اضغط على أي خيار لبدء لعبة جديدة.";
    }
}

// ** 3. التعامل مع حالة الفوز **
function win(userChoice, computerChoice) {
    if (gameIsOver) return;

    const userChoice_div = document.getElementById(userChoice);
    userScore++;
    userScore_span.innerHTML = userScore;

    const message = `${convertToWord(userChoice)} (أنت) يفوز على ${convertToWord(computerChoice)} (الكمبيوتر).`;
    result_p.innerHTML = `${message} **أنت فزت بالجولة! 🎉**`;

    // تسجيل الجولة في السجل
    gameHistory.push({ result: 'win', message: `فزت: ${message}` });
    updateHistoryLog();

    // تأثير الفوز
    userChoice_div.classList.add('green-glow');
    setTimeout(() => userChoice_div.classList.remove('green-glow'), 500);

    checkGameOver();
}

// ** 4. التعامل مع حالة الخسارة **
function lose(userChoice, computerChoice) {
    if (gameIsOver) return;

    const userChoice_div = document.getElementById(userChoice);
    computerScore++;
    computerScore_span.innerHTML = computerScore;

    const message = `${convertToWord(computerChoice)} (الكمبيوتر) يفوز على ${convertToWord(userChoice)} (أنت).`;
    result_p.innerHTML = `${message} **أنت خسرت الجولة. 😢**`;

    // تسجيل الجولة في السجل
    gameHistory.push({ result: 'lose', message: `خسرت: ${message}` });
    updateHistoryLog();

    // تأثير الخسارة
    userChoice_div.classList.add('red-glow');
    setTimeout(() => userChoice_div.classList.remove('red-glow'), 500);

    checkGameOver();
}

// ** 5. التعامل مع حالة التعادل **
function draw(userChoice, computerChoice) {
    if (gameIsOver) return;

    const userChoice_div = document.getElementById(userChoice);

    const message = `${convertToWord(userChoice)} مقابل ${convertToWord(computerChoice)}.`;
    result_p.innerHTML = `${message} **تعادل. 😐**`;

    // تسجيل الجولة في السجل
    gameHistory.push({ result: 'draw', message: `تعادل: ${message}` });
    updateHistoryLog();

    // تأثير التعادل
    userChoice_div.classList.add('gray-glow');
    setTimeout(() => userChoice_div.classList.remove('gray-glow'), 500);
}

// ** دالة إعادة تعيين اللعبة **
function resetGame() {
    userScore = 0;
    computerScore = 0;
    userScore_span.innerHTML = userScore;
    computerScore_span.innerHTML = computerScore;
    result_p.innerHTML = "اختر حركتك لبدء اللعبة.";
    document.getElementById("action-message").innerHTML = "اتخذ خطوتك";

    // إفراغ سجل الجولات
    gameHistory.length = 0;
    historyLog_ul.innerHTML = '';

    gameIsOver = false;
}

// ** 6. منطق اللعبة الرئيسي **
function game(userChoice) {
    if (gameIsOver) {
        resetGame();
        return;
    }

    const computerChoice = getComputerChoice();

    switch (userChoice + computerChoice) {
        // حالات الفوز
        case "rs":
        case "pr":
        case "sp":
            win(userChoice, computerChoice);
            break;
        // حالات الخسارة
        case "sr":
        case "rp":
        case "ps":
            lose(userChoice, computerChoice);
            break;
        // حالات التعادل
        case "rr":
        case "pp":
        case "ss":
            draw(userChoice, computerChoice);
            break;
    }
}

// ** 7. إضافة مستمعي الأحداث **
function main() {
    rock_div.addEventListener('click', () => game("r"));
    paper_div.addEventListener('click', () => game("p"));
    scissors_div.addEventListener('click', () => game("s"));
}

main();