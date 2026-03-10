function countdown(minutes) {
    alert("Countdown started for " + minutes + " minutes.");
    let seconds = minutes * 60; 
    let timer = setInterval(function() {
        if (seconds <= 0) {
            clearInterval(timer);
            alert("Time's up!");
        } else {
            console.log(seconds + " seconds remaining.");
            seconds--;
        }    }, 1000);
}
let timInput = Number(prompt("Enter the number of minutes for the countdown:"));
countdown(timInput);
