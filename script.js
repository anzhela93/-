// плавный скролл по меню
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth"
      });
    }
  });
});

// заглушка для отправки формы
document.querySelector(".contact-form")?.addEventListener("submit", e => {
  e.preventDefault();
  alert("Спасибо! Ваша заявка отправлена.");
});