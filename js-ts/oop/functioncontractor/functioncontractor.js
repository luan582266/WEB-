// function expression
const SinhVien = function(fullName, ID, birthYear, homeTown) {
    // Thuoc tinh
    this.fullName = fullName; 
    this.ID = ID;
    this.birthYear = birthYear;
    this.homeTown = homeTown;

    // Phuong thuc
    this.showInfo = function() {
        return `Full Name: ${this.fullName}, ID: ${this.ID}, Birth Year: ${this.birthYear}, Home Town: ${this.homeTown}`;
    };
};

// function declaration
function Student(fullName, ID, birthYear, homeTown) {
    // Thuoc tinh
    this.fullName = fullName; 
    this.ID = ID;
    this.birthYear = birthYear;
    this.homeTown = homeTown;

    // Phuong thuc
    this.showInfo = function() {
        return `Full Name: ${this.fullName}, ID: ${this.ID}, Birth Year: ${this.birthYear}, Home Town: ${this.homeTown}`;
    };
};

const sv1 = new Student("Nguyen Van A", "123456", 2000, "Hanoi");
console.log(sv1.showInfo()); // Output: Full Name: Nguyen Van A, ID: 123456, Birth Year: 2000, Home Town: Hanoi

let abc = 1; 
console.log(sv1 instanceof Student); // Output: true
console.log(abc instanceof Student); // Output: false

sv1.email = "nguyenvana@email.com"; // Thêm thuộc tính email vào đối tượng sv1
sv1.fullName = "Nguyen Van B";// Cập nhật lại thuộc tính fullName của đối tượng sv1
delete sv1.homeTown; 
console.log(sv1); 