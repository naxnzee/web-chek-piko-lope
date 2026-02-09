const pages = document.querySelectorAll(".page");
const overlay = document.querySelector(".open");
const music = document.getElementById("bgm");

function show(id){
  pages.forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function enter(){
  overlay.classList.remove("show");
  music.play();
  show("home");
}

function next(){
  show("story");
}
