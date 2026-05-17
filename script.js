let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

/* Update Display */

function updateDisplay(){

  let h =
    hours < 10 ? "0" + hours : hours;

  let m =
    minutes < 10 ? "0" + minutes : minutes;

  let s =
    seconds < 10 ? "0" + seconds : seconds;

  let ms =
    milliseconds < 10
    ? "0" + milliseconds
    : milliseconds;

  document.getElementById("display").innerText =
    `${h}:${m}:${s}:${ms}`;
}

/* Stopwatch Logic */

function stopwatch(){

  milliseconds++;

  if(milliseconds == 100){
    milliseconds = 0;
    seconds++;
  }

  if(seconds == 60){
    seconds = 0;
    minutes++;
  }

  if(minutes == 60){
    minutes = 0;
    hours++;
  }

  updateDisplay();
}

/* Start Timer */

function startTimer(){

  if(timer !== null){
    clearInterval(timer);
  }

  timer = setInterval(stopwatch,10);
}

/* Pause Timer */

function pauseTimer(){

  clearInterval(timer);
}

/* Reset Timer */

function resetTimer(){

  clearInterval(timer);

  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;

  updateDisplay();

  document.getElementById("lapsList").innerHTML = "";
}

/* Lap Function */

function lapTime(){

  let lap =
    document.getElementById("display").innerText;

  let li = document.createElement("li");

  li.innerText = "Lap → " + lap;

  document.getElementById("lapsList").appendChild(li);
}
