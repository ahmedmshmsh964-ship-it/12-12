
/* ===================================
   إعداد كلمة السر للمعاينة المبكرة
=================================== */

// اكتب كلمة السر الخاصة بك بين علامتي التنصيص
const EARLY_ACCESS_PASSWORD = "غيّر_هذه_الكلمة";

// موعد فتح الموقع:
// 12 ديسمبر 2026 الساعة 12:12 بعد منتصف الليل بتوقيت مصر
const targetDate = new Date("2026-12-12T00:12:00+02:00").getTime();

const countdownGate = document.getElementById("countdownGate");
const passwordArea = document.getElementById("passwordArea");
const showPasswordButton = document.getElementById("showPasswordButton");
const passwordInput = document.getElementById("earlyPassword");
const passwordSubmit = document.getElementById("passwordSubmit");
const passwordError = document.getElementById("passwordError");

let countdownInterval;

function unlockSite() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }

    if (countdownGate) {
        countdownGate.remove();
    }
}

// تحديث العد التنازلي
function updateCountdown() {
    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {
        unlockSite();
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

// إظهار خانة كلمة السر
showPasswordButton.addEventListener("click", () => {
    passwordArea.hidden = !passwordArea.hidden;

    if (!passwordArea.hidden) {
        passwordInput.focus();
    }
});

// التحقق من كلمة السر
function checkPassword() {
    if (passwordInput.value === EARLY_ACCESS_PASSWORD) {
        unlockSite();
    } else {
        passwordError.hidden = false;
        passwordInput.value = "";
        passwordInput.focus();
    }
}

passwordSubmit.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkPassword();
    }
});

// تشغيل العد التنازلي
if (Date.now() >= targetDate) {
    unlockSite();
} else {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}


/* ===================================
   التنقل بين صفحات الموقع
=================================== */

const pages = document.querySelectorAll(".page");

let currentPage = 0;

function showPage(index) {
    if (index < 0 || index >= pages.length) {
        return;
    }

    currentPage = index;

    pages.forEach((page, i) => {
        page.classList.toggle("active", i === currentPage);
    });

    // تحديث حالة أزرار التالي والسابق
    pages.forEach((page, i) => {
        const previousButton = page.querySelector("[data-prev]");
        const nextButton = page.querySelector("[data-next]");

        if (previousButton) {
            previousButton.disabled = i === 0;
        }

        if (nextButton) {
            nextButton.disabled = i === pages.length - 1;
        }
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// أزرار التنقل
document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(currentPage + 1);
    });
});

document.querySelectorAll("[data-prev]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(currentPage - 1);
    });
});


/* ===================================
   فتح الرسالة
=================================== */

const openLetterButton = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

if (openLetterButton && letterContent) {
    openLetterButton.addEventListener("click", () => {
        letterContent.hidden = false;
        openLetterButton.textContent = "اتفتحت الرسالة ♥";
        openLetterButton.disabled = true;
        openLetterButton.style.opacity = "0.7";
    });
}

// عرض الصفحة الأولى عند فتح الموقع
showPage(0);
