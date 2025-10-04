// lang.js
let currentLang = "en";

document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("langBtn");

  // تفعيل الزر
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "ar" : "en";
      updateLanguage();
    });
  }

  // تحديث النصوص عند التحميل
  updateLanguage();
});

function updateLanguage() {
  const elements = document.querySelectorAll("[data-en][data-ar]");

  elements.forEach(el => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });

  // تحديث اتجاه الصفحة
  document.documentElement.lang = currentLang;
  document.body.dir = currentLang === "ar" ? "rtl" : "ltr";
}
