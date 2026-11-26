// 1. Everyday Dishes Collection & Filter/Search
const recipes = [
  {
    id: 1, title: "Ugali", cat: "Mains", mins: 15, serv: 4,
    desc: "Firm maize meal staple cooked until smooth and fragrant.",
    ing: [{ q: 2, u: "cups", n: "maize flour" }, { q: 4, u: "cups", n: "water" }, { q: 0.5, u: "tsp", n: "salt (optional)" }],
    steps: ["Boil water and salt.", "Stir in maize flour gradually with a wooden spoon.", "Cook and fold over low heat for 8–10 minutes until firm."]
  },
  {
    id: 2, title: "Steamed Rice", cat: "Mains", mins: 25, serv: 4,
    desc: "Fluffy grains of rice cooked with a touch of oil and salt.",
    ing: [{ q: 2, u: "cups", n: "rice" }, { q: 4, u: "cups", n: "water" }, { q: 1, u: "tbsp", n: "cooking oil" }, { q: 1, u: "tsp", n: "salt" }],
    steps: ["Rinse rice until water runs clear.", "Add rice to boiling salted water and oil.", "Cover and simmer on low until water is absorbed."]
  },
  {
    id: 3, title: "Chips", cat: "Sides", mins: 25, serv: 3,
    desc: "Crispy golden potato strips lightly salted.",
    ing: [{ q: 4, u: "large", n: "potatoes" }, { q: 2, u: "cups", n: "cooking oil" }, { q: 1, u: "tsp", n: "salt" }],
    steps: ["Slice potatoes into strips and pat dry.", "Fry in hot oil until golden and crisp.", "Drain and sprinkle with salt."]
  },
  {
    id: 4, title: "Tea (Chai)", cat: "Breakfast", mins: 10, serv: 3,
    desc: "Warm milky tea brewed with ginger or tea masala.",
    ing: [{ q: 2, u: "cups", n: "fresh milk" }, { q: 1.5, u: "cups", n: "water" }, { q: 2, u: "tsp", n: "tea leaves" }, { q: 1, u: "tsp", n: "grated ginger or masala" }],
    steps: ["Boil water with ginger or masala.", "Add tea leaves and milk and bring to a gentle boil.", "Strain and add sugar to taste."]
  },
  {
    id: 5, title: "Cabbage", cat: "Sides", mins: 15, serv: 4,
    desc: "Shredded cabbage sautéed with onion, carrot, and tomato.",
    ing: [{ q: 0.5, u: "head", n: "cabbage, shredded" }, { q: 1, u: "medium", n: "onion" }, { q: 1, u: "medium", n: "carrot, grated" }, { q: 1, u: "medium", n: "tomato" }, { q: 2, u: "tbsp", n: "cooking oil" }],
    steps: ["Fry onion and tomato in oil.", "Add carrot, cabbage, and salt.", "Stir-fry for 5–7 minutes until tender."]
  },
  {
    id: 6, title: "Kales (Sukuma Wiki)", cat: "Sides", mins: 15, serv: 4,
    desc: "Finely sliced kales cooked with onion, tomato, and seasoning.",
    ing: [{ q: 2, u: "bunches", n: "kales, sliced" }, { q: 1, u: "medium", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 2, u: "tbsp", n: "cooking oil" }, { q: 1, u: "tsp", n: "Royco or seasoning & salt" }],
    steps: ["Sauté onion and tomatoes in oil.", "Add kales, seasoning, and salt.", "Cook for about 5 minutes until bright green and soft."]
  },
  {
    id: 7, title: "Chapati", cat: "Mains", mins: 45, serv: 6,
    desc: "Soft layered pan-fried flatbreads.",
    ing: [{ q: 3, u: "cups", n: "wheat flour" }, { q: 1.25, u: "cups", n: "warm water" }, { q: 4, u: "tbsp", n: "cooking oil" }, { q: 1, u: "tsp", n: "salt" }, { q: 1, u: "tbsp", n: "sugar" }],
    steps: ["Knead flour, salt, sugar, oil, and warm water into soft dough; rest 20 mins.", "Roll flat, brush with oil, coil, and roll again.", "Cook on a hot pan with a little oil until golden spots form."]
  },
  {
    id: 8, title: "Potatoes Stew", cat: "Mains", mins: 30, serv: 4,
    desc: "Potatoes simmered in a rich tomato and onion gravy.",
    ing: [{ q: 6, u: "medium", n: "potatoes, cubed" }, { q: 1, u: "large", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 2, u: "tbsp", n: "cooking oil" }, { q: 1.5, u: "cups", n: "water" }, { q: 1, u: "tsp", n: "curry powder, salt & dhania" }],
    steps: ["Fry onion, tomatoes, and spice in oil.", "Add potatoes, salt, and water.", "Simmer until potatoes are tender and top with dhania."]
  },
  {
    id: 9, title: "Beans Stew", cat: "Mains", mins: 30, serv: 4,
    desc: "Pre-boiled beans simmered in savory tomato gravy.",
    ing: [{ q: 3, u: "cups", n: "pre-boiled beans" }, { q: 1, u: "large", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 2, u: "tbsp", n: "cooking oil" }, { q: 1, u: "cup", n: "water or coconut milk" }, { q: 1, u: "tsp", n: "seasoning & salt" }],
    steps: ["Cook onion, tomatoes, and seasoning in oil.", "Add boiled beans, salt, and liquid.", "Simmer 12–15 minutes until thick."]
  },
  {
    id: 10, title: "Porridge (Uji)", cat: "Breakfast", mins: 15, serv: 3,
    desc: "Smooth warm porridge made from millet or sorghum flour.",
    ing: [{ q: 0.75, u: "cup", n: "millet or sorghum flour" }, { q: 4, u: "cups", n: "water" }, { q: 2, u: "tbsp", n: "sugar (to taste)" }],
    steps: ["Mix flour with 1 cup cold water into a smooth paste.", "Pour into 3 cups boiling water while stirring.", "Simmer 10 minutes and sweeten to taste."]
  },
  {
    id: 11, title: "Fish (Fried Tilapia)", cat: "Mains", mins: 30, serv: 2,
    desc: "Seasoned tilapia fried until crisp outside and tender inside.",
    ing: [{ q: 2, u: "whole", n: "tilapia fish" }, { q: 2, u: "tbsp", n: "lemon juice" }, { q: 2, u: "cloves", n: "garlic & ginger" }, { q: 0.5, u: "cup", n: "cooking oil" }, { q: 1, u: "tsp", n: "salt" }],
    steps: ["Season fish with lemon, garlic, ginger, and salt.", "Fry in hot oil until golden on both sides.", "Drain and serve warm."]
  },
  {
    id: 12, title: "Omena", cat: "Mains", mins: 25, serv: 4,
    desc: "Small silver fish cooked with onions, tomatoes, and herbs.",
    ing: [{ q: 2, u: "cups", n: "dried omena" }, { q: 1, u: "large", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 3, u: "tbsp", n: "cooking oil" }, { q: 0.5, u: "tsp", n: "salt & dhania" }],
    steps: ["Soak in hot water and rinse well to remove grit.", "Crisp in oil, then add onion, tomatoes, and salt.", "Simmer briefly and garnish with dhania."]
  },
  {
    id: 13, title: "Lentils", cat: "Mains", mins: 30, serv: 4,
    desc: "Hearty lentils cooked with onion, carrot, tomato, and spices.",
    ing: [{ q: 2, u: "cups", n: "pre-boiled lentils" }, { q: 1, u: "medium", n: "onion" }, { q: 1, u: "medium", n: "carrot" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 2, u: "tbsp", n: "cooking oil" }, { q: 1, u: "cup", n: "water & salt" }],
    steps: ["Sauté onion, carrot, and tomatoes in oil.", "Add lentils, water, and salt.", "Simmer until rich and finish with dhania."]
  },
  {
    id: 14, title: "Sossi", cat: "Mains", mins: 25, serv: 4,
    desc: "Soya chunks simmered in a flavorful tomato and onion sauce.",
    ing: [{ q: 2, u: "cups", n: "dry sossi chunks" }, { q: 1, u: "large", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 2, u: "tbsp", n: "cooking oil" }, { q: 1, u: "cup", n: "water" }, { q: 1, u: "tsp", n: "seasoning, salt & dhania" }],
    steps: ["Soak sossi in hot water until soft, then squeeze out excess water.", "Fry onion, tomatoes, and seasoning in oil.", "Add sossi and water; simmer 10 minutes and top with dhania."]
  },
  {
    id: 15, title: "Eggs", cat: "Breakfast", mins: 10, serv: 2,
    desc: "Quick pan-cooked eggs with optional onion, tomato, or herbs.",
    ing: [{ q: 4, u: "large", n: "eggs" }, { q: 1, u: "tbsp", n: "cooking oil or butter" }, { q: 0.5, u: "tsp", n: "salt" }],
    steps: ["Beat eggs with salt.", "Heat oil or butter in a pan.", "Cook to your liking and serve warm."]
  },
  {
    id: 16, title: "Managu", cat: "Sides", mins: 20, serv: 4,
    desc: "Traditional leafy greens cooked with onion, tomato, and optional milk.",
    ing: [{ q: 2, u: "bunches", n: "managu leaves, chopped" }, { q: 1, u: "large", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 3, u: "tbsp", n: "cooking oil" }, { q: 0.5, u: "cup", n: "milk (optional)" }],
    steps: ["Fry onion and tomatoes in oil.", "Add managu and salt; cook until tender.", "Stir in optional milk for a softer, richer taste."]
  },
  {
    id: 17, title: "Morning Fruits & Juice", cat: "Breakfast", mins: 10, serv: 2,
    desc: "Fresh sliced seasonal fruits paired with freshly prepared juice.",
    ing: [{ q: 3, u: "cups", n: "assorted fresh fruits (mango, pineapple, pawpaw, banana)" }, { q: 2, u: "cups", n: "fresh fruit juice" }, { q: 1, u: "tbsp", n: "lemon or lime juice (optional)" }],
    steps: ["Wash and slice ripe fruits evenly and arrange on plates or bowls.", "Pour chilled fresh juice into glasses.", "Serve together for a light morning setup."]
  },
  {
    id: 18, title: "Burger", cat: "Mains", mins: 20, serv: 2,
    desc: "Savory patty in a toasted bun with fresh toppings and sauce.",
    ing: [{ q: 2, u: "", n: "burger buns" }, { q: 250, u: "g", n: "minced meat patty" }, { q: 1, u: "tbsp", n: "cooking oil" }, { q: 2, u: "leaves", n: "lettuce, tomato & onion slices" }],
    steps: ["Season and pan-fry the patty until cooked through.", "Lightly warm or toast the buns.", "Assemble with patty, vegetables, salt, pepper, and sauce."]
  },
  {
    id: 19, title: "Meat (Beef Stew)", cat: "Mains", mins: 45, serv: 4,
    desc: "Tender beef cubes cooked with onions, tomatoes, garlic, and spices.",
    ing: [{ q: 500, u: "g", n: "beef, cubed" }, { q: 1, u: "large", n: "onion" }, { q: 2, u: "medium", n: "tomatoes" }, { q: 2, u: "cloves", n: "garlic & ginger" }, { q: 2, u: "tbsp", n: "cooking oil" }, { q: 1.5, u: "cups", n: "water" }],
    steps: ["Brown beef with garlic and ginger in oil.", "Add onion, tomatoes, seasoning, and salt.", "Add water and simmer until meat is tender."]
  },
  {
    id: 20, title: "Smokie", cat: "Snacks", mins: 10, serv: 3,
    desc: "Pan-seared or grilled smokies served hot with toppings or sauce.",
    ing: [{ q: 6, u: "", n: "smokies" }, { q: 1, u: "tbsp", n: "cooking oil (optional)" }],
    steps: ["Warm smokies over medium heat in a pan or grill until lightly browned.", "Serve hot with ketchup, chili, or kachumbari."]
  },
  {
    id: 21, title: "Samosa", cat: "Snacks", mins: 40, serv: 4,
    desc: "Crispy triangular pastries filled with spiced minced meat or potatoes.",
    ing: [{ q: 2, u: "cups", n: "flour (for pastry)" }, { q: 250, u: "g", n: "minced meat or boiled spiced potatoes" }, { q: 1, u: "small", n: "onion & dhania" }, { q: 2, u: "cups", n: "cooking oil (for deep frying)" }],
    steps: ["Cook the spiced filling and let it cool.", "Roll dough into triangles, fill, and seal edges neatly.", "Deep-fry in hot oil until golden and crisp."]
  }
];

let selectedCat = "All";
const grid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");

function showRecipes() {
  const q = searchInput.value.trim().toLowerCase();
  const list = recipes.filter(r =>
    (selectedCat === "All" || r.cat === selectedCat) &&
    (!q || r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.ing.some(i => i.n.toLowerCase().includes(q)))
  );

  grid.innerHTML = list.length ? list.map(r => `
    <article class="card">
      <div>
        <div class="card-top"><span class="tag">${r.cat}</span><span>⏱ ${r.mins}m</span></div>
        <h3 style="margin-top:0.5rem;">${r.title}</h3>
        <p>${r.desc}</p>
      </div>
      <div class="card-foot">
        <span>Serves ${r.serv}</span>
        <button type="button" class="chip" onclick="openModal(${r.id})">Open</button>
      </div>
    </article>
  `).join("") : `<p>No matching recipes found.</p>`;
}

document.querySelectorAll("#filters .chip").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("#filters .chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCat = btn.dataset.cat;
    showRecipes();
  };
});
searchInput.oninput = showRecipes;

// 2. Modal & serving scaler
const modal = document.getElementById("modal");
let activeRecipe = null;
let servCount = 2;

function renderModal() {
  const factor = servCount / activeRecipe.serv;
  document.getElementById("mServ").textContent = servCount;
  document.getElementById("mIng").innerHTML = activeRecipe.ing.map(i => {
    const qty = i.q ? `<strong>${Math.round(i.q * factor * 100) / 100}${i.u ? " " + i.u : ""}</strong> ` : "";
    return `<li>${qty}${i.n}</li>`;
  }).join("");
  document.getElementById("mSteps").innerHTML = activeRecipe.steps.map(s => `<li>${s}</li>`).join("");
}

window.openModal = id => {
  activeRecipe = recipes.find(r => r.id === id);
  if (!activeRecipe) return;
  servCount = activeRecipe.serv;
  document.getElementById("mCat").textContent = activeRecipe.cat;
  document.getElementById("mTitle").textContent = activeRecipe.title;
  document.getElementById("mDesc").textContent = activeRecipe.desc;
  renderModal();
  modal.classList.add("open");
};

document.getElementById("closeModal").onclick = () => modal.classList.remove("open");
modal.onclick = e => { if (e.target === modal) modal.classList.remove("open"); };
document.getElementById("minusServ").onclick = () => { if (servCount > 1) { servCount--; renderModal(); } };
document.getElementById("plusServ").onclick = () => { if (servCount < 20) { servCount++; renderModal(); } };

// 3. Kitchen timer
let secsLeft = 600;
let intervalId = null;
const timerText = document.getElementById("timerText");

function drawTimer() {
  const m = String(Math.floor(secsLeft / 60)).padStart(2, "0");
  const s = String(secsLeft % 60).padStart(2, "0");
  timerText.textContent = `${m}:${s}`;
}

document.querySelectorAll("[data-min]").forEach(b => {
  b.onclick = () => { clearInterval(intervalId); intervalId = null; secsLeft = Number(b.dataset.min) * 60; drawTimer(); };
});
document.getElementById("startBtn").onclick = () => {
  if (intervalId || secsLeft <= 0) return;
  intervalId = setInterval(() => {
    secsLeft--;
    drawTimer();
    if (secsLeft <= 0) { clearInterval(intervalId); intervalId = null; alert("Timer finished!"); }
  }, 1000);
};
document.getElementById("pauseBtn").onclick = () => { clearInterval(intervalId); intervalId = null; };
document.getElementById("resetBtn").onclick = () => { clearInterval(intervalId); intervalId = null; secsLeft = 600; drawTimer(); };

// 4. Pantry checklist
const pantry = [
  { id: 1, text: "Maize flour, rice & wheat flour", done: true },
  { id: 2, text: "Onions, tomatoes, kales, managu & dhania", done: false },
  { id: 3, text: "Cooking oil, salt, spices & fresh fruits", done: false }
];
const pantryList = document.getElementById("pantryList");

function showPantry() {
  pantryList.innerHTML = pantry.map(item => `
    <li class="${item.done ? "done" : ""}">
      <label><input type="checkbox" ${item.done ? "checked" : ""} onchange="togglePantry(${item.id})" /><span>${item.text}</span></label>
      <button type="button" class="chip" onclick="delPantry(${item.id})">&times;</button>
    </li>
  `).join("");
}

window.togglePantry = id => { const x = pantry.find(i => i.id === id); if (x) { x.done = !x.done; showPantry(); } };
window.delPantry = id => { const i = pantry.findIndex(x => x.id === id); if (i > -1) { pantry.splice(i, 1); showPantry(); } };

document.getElementById("pantryForm").onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById("pantryInput");
  if (!input.value.trim()) return;
  pantry.push({ id: Date.now(), text: input.value.trim(), done: false });
  input.value = "";
  showPantry();
};

// 5. Add recipe form
document.getElementById("recipeForm").onsubmit = e => {
  e.preventDefault();
  const title = document.getElementById("titleInput").value.trim();
  const cat = document.getElementById("catInput").value;
  const mins = Number(document.getElementById("timeInput").value) || 20;
  const desc = document.getElementById("descInput").value.trim();
  const ing = document.getElementById("ingInput").value.split(",").map(s => s.trim()).filter(Boolean).map(n => ({ q: null, u: "", n }));
  const steps = document.getElementById("stepsInput").value.split("\n").map(s => s.trim()).filter(Boolean);

  recipes.unshift({ id: Date.now(), title, cat, mins, serv: 2, desc, ing, steps });
  e.target.reset();
  document.getElementById("timeInput").value = 25;
  showRecipes();
  document.getElementById("formMsg").textContent = `Added "${title}"!`;
};

// Initial render
showRecipes();
drawTimer();
showPantry();
