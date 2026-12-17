// فتح وقفل القائمة في الموبايل
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// التعامل مع إرسال فورم التواصل
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  if (name) {
    formMessage.textContent = `شكرًا لك يا ${name}! تم استلام رسالتك بنجاح وسنتواصل معك قريبًا.`;
    contactForm.reset();
  }
});
