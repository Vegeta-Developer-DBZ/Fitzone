const PROGRAMS = [
  ["🏋️", "Strength Training", "Build muscle with guided free-weight and machine workouts."],
  ["🔥", "HIIT & Cardio", "Burn calories fast with short, high-energy sessions."],
  ["🧘", "Yoga & Mobility", "Improve flexibility, balance and recovery."],
  ["🥊", "Boxing Fitness", "Fun bag work and drills for stamina and strength."]
];
document.getElementById("programs-grid").innerHTML = PROGRAMS.map(p => `<div class="card"><i>${p[0]}</i><h3>${p[1]}</h3><p>${p[2]}</p></div>`).join("");

const SCHEDULE = {
  "Mon – Wed": [["6:30 AM", "Strength Basics", "Trainer: Rohit"], ["8:00 AM", "Yoga Flow", "Trainer: Anita"], ["6:00 PM", "HIIT Burn", "Trainer: Karan"], ["7:30 PM", "Boxing Fitness", "Trainer: Rohit"]],
  "Thu – Fri": [["6:30 AM", "Cardio Blast", "Trainer: Karan"], ["8:00 AM", "Mobility & Stretch", "Trainer: Anita"], ["6:00 PM", "Strength Pro", "Trainer: Rohit"], ["7:30 PM", "HIIT Burn", "Trainer: Karan"]],
  "Sat – Sun": [["8:00 AM", "Bootcamp", "Trainer: Karan"], ["9:30 AM", "Yoga Flow", "Trainer: Anita"], ["11:00 AM", "Boxing Fitness", "Trainer: Rohit"]]
};
const tabs = document.getElementById("tabs"), table = document.getElementById("table");
function show(day) {
  tabs.innerHTML = Object.keys(SCHEDULE).map(d => `<button class="${d === day ? "on" : ""}" data-d="${d}">${d}</button>`).join("");
  table.innerHTML = SCHEDULE[day].map(r => `<div class="row"><b>${r[0]} · ${r[1]}</b><span>${r[2]}</span></div>`).join("");
}
tabs.addEventListener("click", e => { if (e.target.dataset.d) show(e.target.dataset.d); });
show("Mon – Wed");

document.querySelector(".burger").onclick = () => document.querySelector(".links").classList.toggle("open");
document.querySelectorAll(".links a").forEach(a => a.onclick = () => document.querySelector(".links").classList.remove("open"));

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = document.getElementById("msg");
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const goal = document.getElementById("goal").value;
  if (name.length < 2 || !/^\d{10}$/.test(phone) || !goal) {
    msg.className = "bad";
    msg.textContent = "Please fill every field. The phone number must have 10 digits.";
    return;
  }
  msg.className = "ok";
  msg.textContent = "Welcome " + name + "! We will call you to book your free trial. (Demo form: nothing is sent.)";
  e.target.reset();
});