let start = document.querySelector(".start");
let reset = document.querySelector(".reset");
let timer = document.querySelector(".timer");
let paragraph = document.querySelector("#paragraph");
let wpm = document.querySelector(".wpm");

let timeLeft = 60;
let interval;

timer.textContent = timeLeft;

function startTimer() {
    if(interval)return;
    interval = setInterval(() => {
        if (timeLeft > 0) {
        timeLeft--;
        timer.textContent = timeLeft; 
        } else {
        clearInterval(interval);
        interval = null;
        }
        zeroTime()
    }, 1000);
}

function enableInput() {
  paragraph.disabled = false;
}

function resetTimer() {
  clearInterval(interval);
  timeLeft = 60;
  timer.textContent = timeLeft;
  paragraph.value = "";
  wpm.textContent = "-------"
}

function disabledInput(){
    paragraph.disabled = true;
}

function zeroTime() {
    if (timeLeft === 0) {
        paragraph.disabled = true;

        let text = paragraph.value.trim();
        let chars = text.length;
        let wordsPerMinute = Math.round(chars / 5);

        wpm.textContent = wordsPerMinute;
    }
}


function startApp(){
    startTimer();
    enableInput();
}

function resetApp(){
    resetTimer();
    disabledInput();
}

function wordCount(){
    
}


start.addEventListener("click", startApp);
reset.addEventListener("click", resetApp);






