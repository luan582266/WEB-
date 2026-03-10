const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
console.log(names, names.length);

for (let i = 0; i < names.length; i++) {
    console.log(i, names[i]);
}
// names.forEach((name, index) => {
//     console.log(index, name);
// });
names.forEach(function(value, index) {
    console.log("value = ", value, " index = ", index)
});
// chỉ có thể xem được giá trị của phần tử, không thể thay đổi được phần tử đó
let arr = [1, 2, 3, 4, 5];
for (let element of arr) {
    console.log(element); 
}