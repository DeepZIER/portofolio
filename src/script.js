let list = document.querySelector(".sertifikat-content .sertifikat-wrap");
let items = document.querySelectorAll(
    ".sertifikat-content .sertifikat-wrap .sertifikat-card"
);
let dots = document.querySelectorAll(".sertifikat-content  .dots li");
let prev = document.getElementById("prev");
let next = document.getElementById("next");

let active = 0;
let lengthItems = items.length - 1;

next.onclick = function() {
    if (active + 1 > lengthItems) {
        active = 0;
    } else {
        active = active + 1;
    }
    reloadSlider();
};

prev.onclick = function() {
    if (active - 1 < 0) {
        active = lengthItems;
    } else {
        active = active - 1;
    }
    reloadSlider();
};

let refreshSlider = setInterval(() => {
    next.click();
}, 5000);

function reloadSlider() {
    let checkLeft = items[active].offsetLeft;
    list.style.left = -checkLeft + "px";

    let lastActiveDot = document.querySelector(
        ".sertifikat-content  .dots li.active"
    );
    lastActiveDot.classList.remove("active");
    dots[active].classList.add("active");

    clearInterval(refreshSlider);
    let refreshSlider = setInterval(() => {
        next.click();
    }, 5000);
}

dots.forEach((li, key) => {
    li.addEventListener("click", function() {
        active = key;
        reloadSlider();
    });
});

// animasi typewrite

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

const kata = ["Web Developer", "UI/UX Design", "Data Analyst"];

const el = document.getElementById("typewriter");

let sleepTime = 100;

let kataIndex = 0;

const writeLoop = async() => {
    while (true) {
        let curWord = kata[kataIndex];

        for (let i = 0; i < curWord.length; i++) {
            el.innerText = curWord.substring(0, i + 1);
            await sleep(sleepTime);
        }

        await sleep(sleepTime * 10);

        for (let i = curWord.length; i > 0; i--) {
            el.innerText = curWord.substring(0, i - 1);
            await sleep(sleepTime);
        }

        await sleep(sleepTime * 10);

        if (kataIndex === kata.length - 1) {
            kataIndex = 0;
        } else {
            kataIndex++;
        }
    }
};
writeLoop();

let menu = document.querySelector(".menu-toggle");
let nav = document.querySelector(".ul-nav");

menu.addEventListener("click", function() {
    nav.classList.toggle("slide");
});

// other
let otherItem = document.querySelectorAll(".other-slider .other-item");
let otherNext = document.getElementById("other-next");
let otherPrev = document.getElementById("other-prev");
let explanations = document.querySelectorAll(".other-item-exp");

let otherActive = 3;

function updateExplanation() {
    // Sembunyikan semua penjelasan
    explanations.forEach((exp) => exp.classList.remove("active"));

    // Tampilkan hanya penjelasan yang sesuai dengan slide aktif
    explanations[otherActive].classList.add("active");
}

function loadShow() {
    let stt = 0;
    otherItem[otherActive].style.transform = `none`;
    otherItem[otherActive].style.zIndex = 1;
    otherItem[otherActive].style.filter = `none`;
    otherItem[otherActive].style.opacity = 1;
    for (var i = otherActive + 1; i < otherItem.length; i++) {
        stt++;
        otherItem[i].style.transform = `translateX(${120 * stt}px) scale(${
      1 - 0.2 * stt
    }) perspective(1rem) rotateY(-1deg)`;
        otherItem[i].style.zIndex = -stt;
        otherItem[i].style.filter = `blur(5px)`;
        otherItem[i].style.opacity = stt > 2 ? 0 : 0.6;
    }
    stt = 0;
    for (var i = otherActive - 1; i >= 0; i--) {
        stt++;
        otherItem[i].style.transform = `translateX(${-120 * stt}px) scale(${
      1 - 0.2 * stt
    }) perspective(1rem) rotateY(1deg)`;
        otherItem[i].style.zIndex = -stt;
        otherItem[i].style.filter = `blur(5px)`;
        otherItem[i].style.opacity = stt > 2 ? 0 : 0.6;
    }
    updateExplanation();
}

loadShow();
otherNext.onclick = function() {
    otherActive =
        otherActive + 1 < otherItem.length ? otherActive + 1 : otherActive;
    loadShow();
};
otherPrev.onclick = function() {
    otherActive = otherActive - 1 >= 0 ? otherActive - 1 : otherActive;
    loadShow();
};
updateExplanation();

function updateExplanation(direction = 1) {
    // Sembunyikan semua penjelasan dengan efek geser keluar
    explanations.forEach((exp, index) => {
        if (index === otherActive) {
            exp.style.display = "block";
            exp.style.transform = `translate(Y${direction * 100}%)`; // Geser masuk
            setTimeout(() => {
                exp.style.opacity = 1;
                exp.style.transform = "translateX(0)";
            }, 50);
        } else {
            exp.style.opacity = 0;
            exp.style.transform = `translateY(${-direction * 100}%)`; // Geser keluar
            setTimeout(() => {
                exp.style.display = "none";
            }, 500); // Sembunyikan setelah animasi selesai
        }
    });
}

otherNext.onclick = function() {
    otherActive = (otherActive + 1) % otherItem.length;
    loadShow();
    updateExplanation(1); // Geser dari kanan
};

otherPrev.onclick = function() {
    otherActive = (otherActive - 1 + otherItem.length) % otherItem.length;
    loadShow();
    updateExplanation(-1); // Geser dari kiri
};

// Set penjelasan awal
updateExplanation();