let M1 = [1, 2, 3, 4, 5];
let sum = M1.reduce(
    // tham so 1: accumulator: gia tri tra ve tu lan goi ham truoc do, hoac gia tri khoi tao neu la lan goi dau tien
    // tham so 2: currentValue: gia tri cua phan tu dang duoc xu ly
    // tham so 3: currentIndex: chi so cua phan tu dang duoc xu ly
    // tham so 4: array: mang goc ma reduce duoc goi tren do
    (accumulator, currentValue, currentIndex, array) => {
        return accumulator + currentValue;
    }, 0 // gia tri khoi tao cho accumulator, neu khong co thi mac dinh la phan tu dau tien cua mang
); 
console.log(sum); // 15