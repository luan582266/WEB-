let student = {
    fullName: "John Doe",
    age: 20,
    grade: "A",
    birthday: 2006,
    address: {
        street: "123 Main St",
        city: "Anytown",
        state: "CA"
    }, 
    scores: [90, 85, 92], 
    getAge: function () {
        return new Date().getFullYear() - this.birthday; 
    }, 
    diemTrungBinh: function () {
        sumScores = this.scores.reduce((a, b) => a + b, 0); 
        return sumScores / this.scores.length;
    }, 
    getAge2: function () {
    this.age = new Date().getFullYear() - this.birthday;
    return this.age;
    }
}; 

console.log(student.getAge()); 
console.log(student.diemTrungBinh());
// Truy cập thuộc tính động
let inputkey = prompt("Moi nhap key: (address, scores )"); 
console.log(student[inputkey]); 

console.log(student.fullName); 
student.getAge2(); 
console.log(student.age);
// Thêm thuộc tính mới
student.email = "john.doe@example.com"; 
student["phone"] = "123-456-7890";
console.log(student.email);
console.log(student.phone);
console.log(student);
// Xóa thuộc tính
delete student.email; 
console.log(student); 
console.log(student.email); // undefined
// Cập nhật thuộc tính
student.website = "www.johndoe.com";
console.log(student); // Cập nhật thuộc tính
