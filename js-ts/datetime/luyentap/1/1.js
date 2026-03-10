function calculateAge(inputYear) {
    let yearOfBirth = Number(inputYear); 

    if (!Number.isInteger(yearOfBirth) || yearOfBirth <= 0) {
    alert("Vui lòng nhập một năm hợp lệ.");
    return; 
    }

let currentYear = new Date().getFullYear(); // Lấy năm hiện tại

let age = currentYear - yearOfBirth;
alert("Tuổi của bạn là: " + age);
}
let inputYear = prompt("Nhập năm sinh của bạn:");
calculateAge(inputYear);