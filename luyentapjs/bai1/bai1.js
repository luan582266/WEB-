let M = []; 
let n; 
while (true) {
    n = Number(prompt("Nhập số phần tử của mảng (n > 0):"));
    if (Number.isInteger(n) && n > 0) {
        break; 
    }
}
console.log("Nhập các phần tử của mảng: " + n);
for (let i = 0; i < n; i++) {
    let input = Number(prompt(`Moi nhap vao phan tu thu: ${i + 1}: `)); 
    M.push(input); 
}
console.log("Mảng đã nhập: ", M);