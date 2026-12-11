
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

// فتح الرسالة
const openLetterButton = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

openLetterButton.addEventListener("click", () => {
    letterContent.hidden = false;
    openLetterButton.textContent = "اتفتحت الرسالة ♥";
    openLetterButton.disabled = true;
    openLetterButton.style.opacity = "0.7";
});

// عرض الصفحة الأولى عند فتح الموقع
showPage(0);
