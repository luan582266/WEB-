// const sv1 = {
//     name: "Alice",
//     age: 30,
//     address: {
//         city: "Wonderland",
//         zip: "12345"
//     }
// }
// const sv2 = {
//     name: "Alice",
//     age: 30,
//     address: {
//         city: "Wonderland",
//         zip: "12345"
//     }
// }

// const sinhvien = [sv1, sv2];
// console.log(sinhvien);

// const person = {
//     name: "Bob",
//     age: 25,
//     hobbies: ["reading", "gaming", "hiking"]
// }
// console.log(person); 
// console.log(person.age);
// console.log(person.hobbies[1]);
// console.log(person["name"]);
// person.address = "hanoi"; 
// console.log(person); 
// delete person.address; 
// console.log(person);

const student1 = {
    name: "Charlie",
    age: 22,
}

const student2 = {
    name: "Diana",
    age: 23,
}

const student3 = {
    name: "Ethan",
    age: 24,
}
const students = [student1, student2, student3];
console.log(students);

students.forEach((item, index) => {
    console.log(index, item.name); 
})

for (let key in student1) { // su dung for in de lay key
    console.log(key, student1[key]);
}

for (let item of Object.values(student2)) { // su dung for of de lay value
    console.log(item);
}