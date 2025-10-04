// ====== خلفية نجوم متحركة شفافة ======
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

// إنشاء نجوم
for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2,
    speed: Math.random() * 0.5 + 0.2,
    opacity: Math.random() // ظهور تدريجي
  });
}
function animateStars() {
  // نملأ الخلفية بشفافية بدل السواد
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // مهم: نعمل خلفية شفافة واضحة
  ctx.fillStyle = "rgba(0,0,0,0)";  
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // رسم النجوم
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();

    // حركة النجوم
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateStars);
}


// تحديث الحجم عند تغيير نافذة المتصفح
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
