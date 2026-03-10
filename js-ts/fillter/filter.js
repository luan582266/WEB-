let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 
let eventNumbers = numbers.filter(
    // value: giá trị của phần tử hiện tại
    // index: vị trí của phần tử hiện tại trong mảng
    // array: mảng gốc mà filter đang được gọi trên đó
    (value, index, array) => value % 2 === 0
);
console.log(eventNumbers); // [2, 4, 6, 8, 10]