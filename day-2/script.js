
const btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    document.getElementById("demo").innerHTML = "Clicked!";
});

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("load").innerHTML = "HTML is loaded!";
});

const k = document.getElementById("k");

k.addEventListener("keydown", function(event) {
    document.getElementById("key").innerHTML =
    "You pressed: " + event.key;
});

const box = document.getElementById("box");

box.addEventListener("mouseover", function() {
    box.innerHTML = "Mouse is over me!";
});

box.addEventListener("mouseout", function() {
    box.innerHTML = "Mouse is out!";
});
