document.querySelector(".primary-btn").addEventListener("click", () => {
  alert("Welcome to Poojana 🚀");
});
function toggleMode() {
  document.body.classList.toggle("light-mode");
}
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      card.classList.add("show");
    }
  });
});
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let msg = document.getElementById("login-msg");

  if (user === "" || pass === "") {
    msg.innerText = "❌ Please fill all fields";
    msg.style.color = "red";
  } else {
    msg.innerText = "✅ Login Successful (Demo)";
    msg.style.color = "lightgreen";
  }
}

function signup() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let msg = document.getElementById("login-msg");

  if (user === "" || pass === "") {
    msg.innerText = "❌ Please fill all fields";
    msg.style.color = "red";
  } else {
    msg.innerText = "🎉 Signup Successful (Demo)";
    msg.style.color = "lightblue";
  }
}