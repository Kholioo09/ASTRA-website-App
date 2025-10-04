// بيانات الكويكبات بالكامل (مختصرة هنا ولكن يمكنك التوسيع)
const asteroids = [
  { name: "1 Ceres (A801 AA)", D: 939371, lat: 20, lon: 10 },
  { name: "2 Pallas (A802 FA)", D: 512937, lat: 15, lon: 30 },
  { name: "4 Vesta (A807 FA)", D: 522906, lat: -10, lon: 40 },
  { name: "10 Hygiea (A849 GA)", D: 459842, lat: -25, lon: 15 },
  { name: "16 Psyche (A852 FA)", D: 222269, lat: 35, lon: 60 },
  { name: "21 Lutetia (A852 VA)", D: 98456, lat: 40, lon: -20 },
  { name: "22 Kalliope (A852 WA)", D: 180985, lat: 25, lon: -40 },
  { name: "107 Camilla (A868 WA)", D: 255661, lat: -15, lon: 70 },
  { name: "243 Ida (A884 SB)", D: 31163, lat: 10, lon: -70 },
  { name: "253 Mathilde (A885 VA)", D: 53328, lat: -10, lon: -50 },
  { name: "433 Eros (A898 PA)", D: 16845, lat: -20, lon: -30 },
  { name: "704 Interamnia (A910 TC)", D: 416517, lat: 45, lon: 10 },
  { name: "25143 Itokawa (1998 SF36)", D: 316, lat: -40, lon: 40 },
  { name: "101955 Bennu (1999 RQ36)", D: 489, lat: 30, lon: -10 },
  { name: "152830 Dinkinesh (1999 VD57)", D: 73, lat: 5, lon: 60 },
  { name: "162173 Ryugu (1999 JU3)", D: 896, lat: -5, lon: 30 },
  { name: "185851 (2000 DP107)", D: 877, lat: -30, lon: 80 },
  { name: "67P/Churyumov-Gerasimenko", D: 3287, lat: 50, lon: -40 }
];

// إعداد الخريطة
const map = L.map('map').setView([0, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// تحديد اللون حسب قطر الكويكب
function getColor(D) {
  if (D > 300000) return "red";
  if (D > 100000) return "orange";
  return "green";
}

let markers = [];

function drawAsteroids(filter) {
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  asteroids.forEach(ast => {
    let risk = "low";
    if (ast.D > 300000) risk = "high";
    else if (ast.D > 100000) risk = "medium";

    if (filter === "all" || filter === risk) {
      const marker = L.circleMarker([ast.lat, ast.lon], {
        radius: 7,
        color: getColor(ast.D),
        fillOpacity: 0.85
      }).bindPopup(`<b>${ast.name}</b><br>Diameter: ${ast.D.toLocaleString()} m`);
      marker.addTo(map);
      markers.push(marker);
    }
  });
}

// أول تشغيل
drawAsteroids("all");

// تغيير الفلترة
document.getElementById("filter").addEventListener("change", function() {
  drawAsteroids(this.value);
});
