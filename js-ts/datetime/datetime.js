// let currentDate = new Date(); 
// console.log(currentDate); 
// let currentYear = currentDate.getFullYear();
// console.log(currentYear); 
// let currentMonth = currentDate.getMonth() + 1;  
// console.log(currentMonth);
// let currentDay = currentDate.getDate();
// console.log(currentDay);
// let currentHour = currentDate.getHours();
// console.log(currentHour);
// let currentMinute = currentDate.getMinutes();
// console.log(currentMinute);
// let currentSecond = currentDate.getSeconds();
// console.log(currentSecond);
// console.log(`Current date and time: ${currentDate}`);


// const currentDateTime = new Date().getTime();
// console.log(currentDateTime); 

function xinChao() {
    console.log("Xin chào, tôi là một hàm JavaScript!");
}
setTimeout(xinChao, 2000); // Hàm xinChao sẽ được gọi sau 2 giây (2000 milliseconds)

function updateTime() {
    let currentTime = new Date(); 
    console.log(currentTime); 
}
// setInterval(updateTime, 1000); // Hàm updateTime sẽ được gọi mỗi giây (1000 milliseconds)

let counter = 0; 
function count() {
    console.log(counter++); 
    if (counter > 10) {
        clearInterval(intervalId); // Dừng việc gọi hàm count sau khi counter vượt quá 10  
    }
}
let intervalId = setInterval(count, 1000); 