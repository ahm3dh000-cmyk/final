// ===========================
// Hero Text Animation
// ===========================
const text = "بسرعه الصاورخ، الخديوي معاك اينما كنت";
const fadeText = document.getElementById("fade-text");

text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.opacity = 0;
    span.style.transition = "opacity 0.3s";
    fadeText.appendChild(span);

    setTimeout(() => {
        span.style.opacity = 1;
    }, i * 100);
});

// ===========================
// Scroll Reveal Animation (سلس)
// ===========================
const scrollElements = document.querySelectorAll('.scroll-reveal');

const elementInView = (el, offset = 100) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight || document.documentElement.clientHeight) - offset;
};

const displayScrollElement = (element) => {
    element.classList.add('active');
};

const hideScrollElement = (element) => {
    if(!element.classList.contains('footer')) { // الفوتر لا يختفي
        element.classList.remove('active');
    }
};

const handleScrollAnimation = () => {
    scrollElements.forEach(el => {
        if(elementInView(el, 100)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener('scroll', handleScrollAnimation);

// Initial check
handleScrollAnimation();


// back 2 top
$(document).ready(function() {
    // إظهار الزرار عند التمرير لأسفل أكثر من 200px
    $(window).scroll(function() {
        if ($(this).scrollTop() > 350) {
            $('#backToTop').fadeIn();
        } else {
            $('#backToTop').fadeOut();
        }
    });

    // عند الضغط على الزرار ترجع الصفحة للأعلى بسلاسة
    $('#backToTop').click(function() {
        $('html, body').animate({scrollTop: 0}, 800); // 800ms سرعة الرجوع للأعلى
        return false;
    });
});
