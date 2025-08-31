const categories = [
  "SCHMIEDER KLINIK",
  "PRIVAT",
  "Hilfeleistung bzw. Tragehilfen/privat",
  "HAUSNOTRUF",
  "ZFP Reichenau",
  "LEERFAHRT",
  "FEHLFAHRT",
  "KH - KONSTANZ",
  "KH - SINGEN"
];

// Дані з Tarif.xlsx (прикладова структура)
const data = {
  "SCHMIEDER KLINIK": [
    { tarif: "3 - Tragestuhl", nr: "3491", ort: "SCHM. GAILINGEN → SCHM. ALLENSBACH / MRT" },
    { tarif: "4 - Laufen", nr: "3491", ort: "SCHM. GAILINGEN → SCHM. ALLENSBACH / MRT" },
    { tarif: "5 - Rollstuhl", nr: "3491", ort: "SCHM. GAILINGEN → SCHM. ALLENSBACH / MRT" }
  ],
  "PRIVAT": [
    { tarif: "3 - Tragestuhl", nr: "6600", ort: "WHG" },
    { tarif: "4 - Laufen", nr: "6600", ort: "WHG" },
    { tarif: "5 - Rollstuhl", nr: "6600", ort: "WHG" }
  ],
  "Hilfeleistung bzw. Tragehilfen/privat": [
    { tarif: "3 - Tragestuhl", nr: "2800", ort: "HOCH HELFEN → WHG" },
    { tarif: "4 - Laufen", nr: "2800", ort: "HOCH HELFEN → WHG" },
    { tarif: "5 - Rollstuhl", nr: "2800", ort: "HOCH HELFEN → WHG" }
  ],
  "HAUSNOTRUF": [
    { tarif: "3 - Tragestuhl", nr: "8609", ort: "HNR NR. ___ → WHG" },
    { tarif: "4 - Laufen", nr: "8609", ort: "HNR NR. ___ → WHG" },
    { tarif: "5 - Rollstuhl", nr: "8609", ort: "HNR NR. ___ → WHG" }
  ],
  "ZFP Reichenau": [
    { tarif: "3 - Tragestuhl", nr: "2775", ort: "ZFP ST. 92" },
    { tarif: "4 - Laufen", nr: "2775", ort: "ZFP ST. 92" },
    { tarif: "5 - Rollstuhl", nr: "2775", ort: "ZFP ST. 92" }
  ],
  "LEERFAHRT": [
    { tarif: "3 - Tragestuhl", nr: "4204", ort: "4202 / 4203 / 4205 / 4206" },
    { tarif: "4 - Laufen", nr: "4204", ort: "4202 / 4203 / 4205 / 4206" },
    { tarif: "5 - Rollstuhl", nr: "4204", ort: "4202 / 4203 / 4205 / 4206" }
  ],
  "FEHLFAHRT": [
    { tarif: "3 - Tragestuhl", nr: "4204", ort: "81" },
    { tarif: "4 - Laufen", nr: "4204", ort: "81" },
    { tarif: "5 - Rollstuhl", nr: "4204", ort: "81" }
  ],
  "KH - KONSTANZ": [
    { tarif: "3 - Tragestuhl", nr: "1203", ort: "ZNA MED KONSTANZ → ZNA MED SINGEN" },
    { tarif: "4 - Laufen", nr: "1203", ort: "ZNA MED KONSTANZ → ZNA MED SINGEN" },
    { tarif: "5 - Rollstuhl", nr: "1203", ort: "ZNA MED KONSTANZ → ZNA MED SINGEN" }
  ],
  "KH - SINGEN": [
    { tarif: "3 - Tragestuhl", nr: "3214", ort: "ZNA MED SINGEN → ZNA MED KONSTANZ" },
    { tarif: "4 - Laufen", nr: "3214", ort: "ZNA MED SINGEN → ZNA MED KONSTANZ" },
    { tarif: "5 - Rollstuhl", nr: "3214", ort: "ZNA MED SINGEN → ZNA MED KONSTANZ" }
  ]
};

const mainContainer = document.getElementById("main-buttons");
const detailContainer = document.getElementById("detail-buttons");
const output = document.getElementById("output");
const detailsBlock = document.getElementById("details");
const selectedCategory = document.getElementById("selected-category");

categories.forEach(cat => {
  const btn = document.createElement("button");
  btn.textContent = cat;
  btn.addEventListener("click", () => showDetails(cat));
  mainContainer.appendChild(btn);
});

function showDetails(category) {
  selectedCategory.textContent = category;
  detailContainer.innerHTML = "";
  output.textContent = "Результат: —";
  detailsBlock.classList.remove("hidden");

  data[category].forEach(item => {
    const btn = document.createElement("button");
    btn.textContent = item.tarif;
    btn.addEventListener("click", () => {
      output.innerHTML = `
        Код: <strong>${item.nr}</strong><br>
        Тариф: <strong>${item.tarif}</strong><br>
        Маршрут: <strong>${item.ort}</strong>
      `;
    });
    detailContainer.appendChild(btn);
  });
}

// PWA: реєстрація service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
