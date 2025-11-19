    // الزرار الهامبورجر
const btn = document.getElementById("hamburgerBtn");
const links = document.getElementById("navbarLinks");

    btn.addEventListener("click", () => {
        btn.classList.toggle("active");
        links.classList.toggle("show");
    });
// ______________________________________________________________________________
// انيميشن الجمله بتاعت الهيرو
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
  }, i * 100); // 100ms بين كل حرف
});
// _______________________________________________________________________________

