let person = {
    name: "John",
    age: 30
};
let keys = Object.keys(person);
console.log(keys); // Output: ["name", "age"]

let values = Object.values(person);
console.log(values); // Output: ["John", 30]

let entries = Object.entries(person);
console.log(entries); // Output: [["name", "John"], ["age", 30]] 

let target = {c: 100}; 
let source1 = {a: 1}; 
let source2 = {b: 2};
Object.assign(target, source1, source2);
console.log(target); // Output: {c: 100, a: 1, b: 2}

let target2 = {...source1, ...source2};
console.log(target2); // Output: {a: 1, b: 2}
// Kiểm tra thuộc tính có tồn tại trong đối tượng hay không
console.log(person.hasOwnProperty("name")); // Output: true
console.log(person.hasOwnProperty("toString")); // Output: false
// Đóng băng đối tượng để ngăn chặn việc thay đổi thuộc tính
Object.freeze(person);
person.name = "Jane";
console.log(person.name); // Output: "John" (không thay đổi được vì đối tượng đã bị đóng băng)
// Kiểm tra xem đối tượng có bị đóng băng hay không, ngăn chặn việc thêm, xóa, chỉ được phép sửa thuộc tính 
Object.seal(person);
delete person.age;
console.log(person.age); // Output: 30 (không thể xóa thuộc tính vì đối tượng đã bị niêm phong)