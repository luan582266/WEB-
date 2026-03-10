class SinhVien {
    constructor(fullName, ID, birthYear, homeTown) {
        this.fullName = fullName;
        this.ID = ID;
        this.birthYear = birthYear;
        this.homeTown = homeTown;
    }

    showInfo() {
        return `Họ tên: ${this.fullName} - ID: ${this.ID} - Năm sinh: ${this.birthYear} - Quê quán: ${this.homeTown}`;
    }
    calAge(currentYear) { // Thêm phương thức calAge vào class SinhVien
        return currentYear - this.birthYear;
    }
}

const sv1 = new SinhVien("Nguyen Van A", "123456", 2000, "Hanoi"); 
console.log(sv1); // Output: SinhVien { fullName: 'Nguyen Van A', ID: '123456', birthYear: 2000, homeTown: 'Hanoi' }
console.log(sv1.showInfo()); // Output: Họ tên: Nguyen Van A - ID: 123456 - Năm sinh: 2000 - Quê quán: Hanoi

console.log(Object.getPrototypeOf(sv1) === SinhVien.prototype); // Output: true

// SinhVien.prototype.calAge = function(currentYear) { // Thêm phương thức calAge vào prototype của SinhVien
//     return currentYear - this.birthYear;           // day la cach be ngoai class 
// }
console.log(sv1.calAge(2026)); // Output: 26
console.log(sv1); // Output: SinhVien { fullName: 'Nguyen Van A', ID: '123456', birthYear: 2000, homeTown: 'Hanoi' } 