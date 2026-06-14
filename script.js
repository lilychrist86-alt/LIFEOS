function updateClock(){

const now = new Date();

document.getElementById("time").innerText =
now.toLocaleTimeString();

document.getElementById("date").innerText =
now.toDateString();

}

setInterval(updateClock,1000);
updateClock();

function addTask(){

let input =
document.getElementById("taskInput");

if(input.value==="") return;

let li =
document.createElement("li");

li.innerText = input.value;

document.getElementById("taskList")
.appendChild(li);

input.value="";
}

function append(value){
document.getElementById("calcDisplay").value += value;
}

function calculate(){

let display =
document.getElementById("calcDisplay");

display.value = eval(display.value);

}

function clearCalc(){

document.getElementById("calcDisplay").value = "";

}

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "25px";
glow.style.height = "25px";
glow.style.borderRadius = "50%";
glow.style.background = "white";
glow.style.pointerEvents = "none";
glow.style.zIndex = "9999";
glow.style.mixBlendMode = "difference";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});
