function createRandomArray(n) {
    let arr = []; 
    for (let i = 0; i < n; i++) {
        arr.push(Math.floor(Math.random() * 100)); // Generate random numbers between 0 and 99
    }
    return arr;
}

let n = parseInt(prompt("Nhập số lượng phần tử của mảng:"));
let randomArray = createRandomArray(n);
console.log("Mảng ngẫu nhiên:", randomArray);

console.log(randomArray.join()); // In ra mảng dưới dạng chuỗi, các phần tử cách nhau bằng dấu cách

let reserseArray = randomArray.slice().reverse(); // Tạo một bản sao của mảng và đảo ngược nó
console.log("Mảng đảo ngược:", reserseArray);

function sortArray(arr) {
    return arr.slice().sort((a, b) => a - b); // Tạo một bản sao của mảng và sắp xếp nó theo thứ tự tăng dần
}
let sortedArray = sortArray([...randomArray]); // Sử dụng spread operator để tạo một bản sao của mảng gốc
console.log("Mảng đã sắp xếp:", sortedArray);
// cach 1: tinh toan bo phan tu trong mang
let sum = 0;
for (let i = 0; i < randomArray.length; i++) {
    sum += randomArray[i]; // Tính tổng các phần tử trong mảng
}
console.log("Tổng các phần tử trong mảng:", sum);
// cach 2: dung reduce de tinh tong
let sumwithreduce = randomArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0); // Sử dụng reduce để tính tổng các phần tử trong mảng
console.log("Tổng các phần tử trong mảng (sử dụng reduce):", sumwithreduce);

let searchNum = Number(prompt("Nhập số cần tìm trong mảng:"));
let indexArr = []; 
for (let i = 0; i < randomArray.length; i++) {
    if (searchNum === randomArray[i]) {
        indexArr.push(i); // Nếu tìm thấy số cần tìm, thêm chỉ số của nó vào mảng indexArr
    }
}
if (indexArr.length > 0) {
    console.log(`Số ${searchNum} được tìm thấy tại các chỉ số: ${indexArr.join(", ")}`); // In ra các chỉ số của số cần tìm
} else {
    console.log(`Số ${searchNum} không được tìm thấy trong mảng.`); // Thông báo nếu số cần tìm không có trong mảng
}