
/* DAILY MEDITATIONS
   Interactive app features
*/

// DAILY INSPIRATIONAL MESSAGES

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
  const day = Math.floor(
    Date.now() / 86400000
  );

  return messages[day % messages.length];
}

// PANIC SUPPORT

function showSupport() {
  const support = document.createElement("div");

  support.className = "support-overlay";

  support.innerHTML = `
    <div class="support-box">
      <h2>Take a moment. 💜</h2>

      <p>You are here. You are breathing.
      You only need to focus on this moment.</p>

      <h3>Try this grounding exercise:</h3>

      <p>5 things you can see</p>
      <p>4 things you can feel</p>
      <p>3 things you can hear</p>
      <p>2 things you can smell</p>
      <p>1 thing you can taste</p>

      <p>Take a slow, comfortable breath.</p>

      <button onclick="this.closest('.support-overlay').remove()">
        I'M READY
      </button>
    </div>
  `;

  document.body.appendChild(support);
}

// FAVOURITES

function saveFavourite(message) {
  let favourites = JSON.parse(
    localStorage.getItem("favourites") || "[]"
  );

  if (!favourites.includes(message)) {
    favourites.push(message);
    localStorage.setItem(
      "favourites",
      JSON.stringify(favourites)
    );
  }

  alert("Saved to your favourites! ♡");
}

function getFavourites() {
  return JSON.parse(
    localStorage.getItem("favourites") || "[]"
  );
}

// DAILY REFLECTIONS

function saveReflection(reflection) {
  const reflections = JSON.parse(
    localStorage.getItem("reflections") || "[]"
  );

  reflections.push({
    date: new Date().toLocaleDateString(),
    text: reflection
  });

  localStorage.setItem(
    "reflections",
    JSON.stringify(reflections)
  );

  alert("Your reflection has been saved. 💜");
}

// RECOVERY MILESTONES

function calculateDays(startDate) {
  const start = new Date(startDate);
  const today = new Date();

  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return Math.max(
    0,
    Math.floor(
      (today - start) / 86400000
    )
  );
}

// DISPLAY TODAY'S MESSAGE

document.addEventListener("DOMContentLoaded", () => {
  console.log("Daily Meditations is ready! 💜");
  console.log("Today's message:", getDailyMessage());
});
