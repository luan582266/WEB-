
function updateClock() {
    const now = new Date(); 
    // padstart(2, "0") la ham them so 0 vao truoc neu chuoi khong du do dai la 2
    const hours = String(now.getHours()).padStart(2, "0"); // chuoi gio, neu khong du do dai la 2 thi them so 0 vao truoc
    const minutes = String(now.getMinutes()).padStart(2, "0"); // chuoi phut, neu khong du do dai la 2 thi them so 0 vao truoc
    const seconds = String(now.getSeconds()).padStart(2, "0"); // chuoi giay, neu khong du do dai la 2 thi them so 0 vao truoc
    const timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById("clock").innerHTML = timeString;
}

setInterval(updateClock, 1000); 