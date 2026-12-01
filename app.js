
/* DAILY MEDITATIONS
   Step 4C - Interactive features
*/

// PAGE NAVIGATION

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  document.querySelectorAll(".bottom-nav button").forEach(button => {
    button.classList.remove("active");
  });

  const navButtons = document.querySelectorAll(".bottom-nav button");

  const pageOrder = ["home", "readings", "favorites", "journal"];
  const index = pageOrder.indexOf(pageId);

  if (index !== -1 && navButtons[index]) {
    navButtons[index].classList.add("active");
  }

  if (pageId === "favorites") {
    displayFavourites();
  }

  if (pageId === "journal") {
    displayReflections();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// DAILY INSPIRATION

const messages = [
  "Progress, not perfection.",
  "You are stronger than you think.",
  "One day at a time.",
  "Your past does not define your future.",
  "Recovery is possible.",
  "You don't have to do this alone.",
  "Every small step counts.",
  "Keep going. Your story isn't over."
];

function getDailyMessage() {
  const day = Math.floor(Date.now() / 86400000);
  return messages[day % messages.length];
}

function displayDailyMessage() {
  const message = document.getElementById("daily-message");

  if (message) {
    message.textContent = getDailyMessage();
  }
}

// FAVOURITES

function getFavourites() {
  return JSON.parse(localStorage.getItem("favourites") || "[]");
}

function saveFavourite(message) {
  const favourites = getFavourites();

  if (!favourites.includes(message)) {
    favourites.push(message);

    localStorage.setItem(
      "favourites",
      JSON.stringify(favourites)
    );

    alert("Saved to your favourites! ♡");
  } else {
    alert("Already in your favourites! ♡");
  }
}

function removeFavourite(message) {
  const favourites = getFavourites().filter(item => item !== message);

  localStorage.setItem(
    "favourites",
    JSON.stringify(favourites)
  );

  displayFavourites();
}

function displayFavourites() {
  const container = document.getElementById("favourites-list");

  if (!container) return;

  const favourites = getFavourites();

  if (favourites.length === 0) {
    container.innerHTML = "<p>You haven't saved anything yet. ♡</p>";
    return;
  }

  container.innerHTML = "";

  favourites.forEach(message => {
    const item = document.createElement("div");
    item.className = "saved-item";

    const text = document.createElement("p");
    text.textContent = message;

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeFavourite(message));

    item.append(text, remove);
    container.appendChild(item);
  });
}

// JOURNAL

function getReflections() {
  return JSON.parse(localStorage.getItem("reflections") || "[]");
}

function submitReflection() {
  const input = document.getElementById("reflection");
  const text = input.value.trim();

  if (!text) {
    alert("Please write something before saving.");
    return;
  }

  const reflections = getReflections();

  reflections.unshift({
    date: new Date().toLocaleString(),
    text: text
  });

  localStorage.setItem(
    "reflections",
    JSON.stringify(reflections)
  );

  input.value = "";

  alert("Your reflection has been saved. 💜");

  displayReflections();
}

function displayReflections() {
  const container = document.getElementById("reflections-list");

  if (!container) return;

  const reflections = getReflections();

  if (reflections.length === 0) {
    container.textContent = "Your saved reflections will appear here.";
    return;
  }

  container.innerHTML = "";

  reflections.forEach(reflection => {
    const item = document.createElement("div");
    item.className = "saved-item";

    const text = document.createElement("p");
    text.textContent = reflection.text;

    const date = document.createElement("small");
    date.textContent = reflection.date;

    item.append(text, date);
    container.appendChild(item);
  });
}

// RECOVERY MILESTONES

function updateMilestones() {
  const input = document.getElementById("recovery-date");
  const result = document.getElementById("milestone-result");

  if (!input.value) {
    alert("Please select your recovery start date.");
    return;
  }

  const start = new Date(input.value + "T00:00:00");
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (start > today) {
    alert("Please select today or an earlier date.");
    return;
  }

  const days = Math.floor(
    (today - start) / 86400000
  );

  const milestones = [1, 7, 14, 30, 60, 90, 180, 365];

  const next = milestones.find(value => value > days);

  result.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = days;

  const label = document.createElement("p");
  label.textContent = days === 1 ? "day of progress" : "days of progress";

  const encouragement = document.createElement("p");
  encouragement.textContent = next
    ? "Your next milestone is " + next + " days. Keep going! 💜"
    : "You've reached an incredible milestone. Keep going! 💜";

  result.append(heading, label, encouragement);
}

// PANIC SUPPORT

function showSupport() {
  const overlay = document.createElement("div");
  overlay.className = "support-overlay";

  const box = document.createElement("div");
  box.className = "support-box";

  const heading = document.createElement("h2");
  heading.textContent = "Take a moment. 💜";

  const intro = document.createElement("p");
  intro.textContent = "You are here. You are breathing. Focus on this moment.";

  const exercise = document.createElement("h3");
  exercise.textContent = "Try the 5-4-3-2-1 grounding exercise";

  const steps = [
    "5 things you can see",
    "4 things you can feel",
    "3 things you can hear",
    "2 things you can smell",
    "1 thing you can taste"
  ];

  box.append(heading, intro, exercise);

  steps.forEach(step => {
    const paragraph = document.createElement("p");
    paragraph.textContent = step;
    box.appendChild(paragraph);
  });

  const closing = document.createElement("p");
  closing.textContent = "Take a slow, comfortable breath. You don't have to solve everything right now.";

  const close = document.createElement("button");
  close.textContent = "CLOSE";
  close.addEventListener("click", () => overlay.remove());

  box.append(closing, close);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  close.focus();
}

// START APP

document.addEventListener("DOMContentLoaded", () => {
  displayDailyMessage();
  displayFavourites();
  displayReflections();

  console.log("Daily Meditations is ready! 💜");
});
