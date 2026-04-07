const btn = document.getElementById("enter-btn");
const welcome = document.getElementById("welcome-screen");
const main = document.getElementById("main-content");
const pic = document.getElementById("profile-pic");

// Enter button
btn.addEventListener("click", () => {
  welcome.style.display = "none";
  main.classList.remove("hidden");
});

// Mouse animation on image
document.addEventListener("mousemove", (e) => {
  let x = (window.innerWidth / 2 - e.pageX) / 25;
  let y = (window.innerHeight / 2 - e.pageY) / 25;

  pic.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});