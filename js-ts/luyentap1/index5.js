let name = "Đỗ Triệu Luân"; 
let age = 2006; 
const today = new Date(); 
const currentYear = today.getFullYear(); 
let tuoi = currentYear - age; 
if (tuoi >= 24) {
    let isStudent = false; 
    console.log(isStudent);
    console.log("Bạn không phải sinh viên");
}
else {
    let isStudent = true; 
    console.log(isStudent);
    console.log("Bạn là sinh viên");
}
const info = `Name: ${name}, Age: ${tuoi}`;
console.log(info);