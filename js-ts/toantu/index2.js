// phép cộng 
const a = 5, b = 10, c = 15; 
console.log(a + b + c);
// phép trừ
console.log(c - b - a);
// phép nhân
console.log(a * b * c);
// phép chia
console.log(c / a);
// phép chia lấy dư
console.log(c % a);
// phép tăng
let x = 5;
x++;
console.log(x); 
// phép giảm
let y = 10;
y--;
console.log(y); 
// phép gán
let z = 20;
z += 5; // tương đương z = z + 5
console.log(z); 
z -= 5; // tương đương z = z - 5
console.log(z); 
z *= 2; // tương đương z = z * 2
console.log(z); 
z /= 2; // tương đương z = z / 2    
console.log(z); 
// phép so sánh
console.log(a == b); // bằng
console.log(a != b); // khác
console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);
// phép logic
console.log((a < b) && (b < c));
console.log((a < b) || (b > c));
console.log(!(a < b));

let m = 5; 
// const n = m++;
const p = ++m;  
console.log(" m = " + m); 
// console.log(" n = " + n);
console.log(" p = " + p);

// toán tử so sánh 
console.log(5 === '5'); // so sánh cả giá trị và kiểu dữ liệu
console.log(5 !== '5'); // so sánh cả giá trị và kiểu dữ liệu