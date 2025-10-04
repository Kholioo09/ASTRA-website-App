const langBtn = document.getElementById("langBtn");

langBtn.addEventListener("click", () => {
  if (langBtn.textContent === "EN") {
    langBtn.textContent = "AR";
    document.body.dir = "rtl"; // اتجاه الكتابة عربي
  } else {
    langBtn.textContent = "EN";
    document.body.dir = "ltr"; // اتجاه الكتابة إنجليزي
  }
});

// ===== Typing effect للجملة =====
document.addEventListener("DOMContentLoaded", () => {
  const text = "شهاب يزين السماء و هدفنا ان يبقى كذلك";
  const tagline = document.getElementById("tagline");
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      tagline.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 120); // سرعة الكتابة (ممكن تزود/تقلل)
    }
  }

  typeWriter();
});
