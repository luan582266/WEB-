const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
console.log(names); // ['Alice', 'Bob', 'Charlie', 'David', 'Eve']
const other = ["Jack", 25, [1, 2, 3]];
console.log(other);
console.log(names[0]);
names.push(true, 123); // them phan tu vao cuoi mang
console.log(names); 
names.unshift("Zara"); // them phan tu vao dau mang
console.log(names);
names.pop(); // xoa phan tu cuoi mang va tra ve phan tu da xoa
console.log(names);
names.shift(); // xoa phan tu dau mang va tra ve phan tu da xoa
console.log(names);

let arr = [1, 2, 3, 4, 5];
let arr2 = [6, 7, 8, 9, 10];
let combined = arr.concat(arr2); // noi 2 mang
console.log(combined); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let arr3 = [1, 2, 3, 4, 5];
let index = arr3.indexOf(3); // tim chi so cua phan tu trong mang
console.log(index); // 2
let arr4 = [1, 2, 3, 4, 5];
let lastIndex = arr4.lastIndexOf(3); // tim chi so cuoi cung cua phan tu trong mang
console.log(lastIndex); // 2

let arr5 = [1, 2, 3, 4, 5];
arr5.reverse(); // dao nguoc mang
console.log(arr5); // [5, 4, 3, 2, 1]

let arr6 = [1, 2, 3, 4, 5];
let arr7 = arr6.slice().reverse(); // tao mot mang moi va dao nguoc no
console.log(arr7); // [5, 4, 3, 2, 1]
console.log(arr6); // [1, 2, 3, 4, 5] mang goc van giu nguyen

let arr8 = [1, 2, 3, 4, 5];
let strng = arr8.join(); // chuyen mang thanh chuoi, mac dinh la dau phay
console.log(strng); // "1,2,3,4,5"
let strng2 = arr8.join(" - "); // chuyen mang thanh chuoi voi dau phay la " - "
console.log(strng2); // "1 - 2 - 3 - 4 - 5"

let arr9 = [1, 2, 3, 4, 5];
arr9.splice(2, 1); // xoa 1 phan tu tai chi so 2
console.log(arr9); // [1, 2, 4, 5]
arr9.splice(2, 0, 3); // them 1 phan tu tai chi so 2 ma khong xoa phan tu nao
console.log(arr9); // [1, 2, 3, 4, 5]
arr9.splice(2, 1, 99); // thay the 1 phan tu tai chi so 2 bang 99
console.log(arr9); // [1, 2, 99, 4, 5]

let arr10 = [1, 2, 3, 4, 5];
let arr11 = [...arr10]; // sao chep mang arr10 sang arr11
console.log(arr11); // [1, 2, 3, 4, 5]
arr10[0] = 99;
console.log(arr10); // [99, 2, 3, 4, 5]
console.log(arr11); // [1, 2, 3, 4, 5] arr11 van giu nguyen gia tri cu

function sum(a, b, c) {
    return a + b + c;
}
let numbers = [1, 2, 3];
let result = sum(...numbers); // truyen tung phan tu cua mang numbers vao ham sum
console.log(result); // 6

let arr12 = [1, 2, 3];
let arr13 = [4, 5, 6];
let combined2 = [...arr12, ...arr13]; // noi 2 mang arr12 va arr13
console.log(combined2); // [1, 2, 3, 4, 5, 6]

let arr14 = [1, 2, 3];
let arr15 = [0, ...arr14, 4]; // tao mang moi voi phan tu 0 o dau, sau do la cac phan tu cua arr14, cuoi cung la phan tu 4
console.log(arr15); // [0, 1, 2, 3, 4]

let myName = "Alice";
let chars = [...myName]; // chuyen chuoi thanh mang cac ky tu
console.log(chars); // ['A', 'l', 'i', 'c', 'e']

let sorted = ["b", "a", "c"].sort(); // sap xep mang theo thu tu chu cai
console.log(sorted); // ['a', 'b', 'c']
let sorted1 = ["banana", "apple", "cherry"].sort(); // sap xep mang theo thu tu chu cai
console.log(sorted1); // ['apple', 'banana', 'cherry']

let arr16 = [1, 2, 3, 4, 5];
let sorted2 = arr16.sort((a, b) => b - a); // sap xep mang theo thu tu giam dan
console.log(sorted2); // [5, 4, 3, 2, 1]
let sorted3 = arr16.sort((a, b) => a - b); // sap xep mang theo thu tu tang dan
console.log(sorted3); // [1, 2, 3, 4, 5]