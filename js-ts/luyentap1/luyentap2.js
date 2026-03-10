const pr1 = {
    name: "Nguyen Van A",
    age: 18,
    address: "Ha Noi"
}
const pr2 = {
    name: "Tran Thi B",
    age: 20,
    address: "Hai Phong"
}
const pr3 = {
    name: "Le Van C",
    age: 22,
    address: "Da Nang"
}
const pr4 = {
    name: "Pham Thi D",
    age: 19,
    address: "Can Tho"
}
const pr5 = {
    name: "Hoang Van E",
    age: 21,
    address: "Hue"
}
// Tao mang chua cac doi tuong
const people = [pr1, pr2, pr3, pr4, pr5];
console.log(people);
// Lay ra doi tuong dau tien trong mang
const firstPerson = people[0]; 
console.log("Ten san pham dau tien: ", firstPerson.name); 
const people1 = [pr1, {
    name: pr2.name, 
    age: pr2.age,
    address: "Hai Phong"
}, pr3, pr4, pr5];
console.log(people1);
// them doi tuong moi vao cuoi mang
people.push({
    name: "Le Thi F",
    age: 23,
    address: "Nha Trang"
})
console.log(people);
// xoa doi tuong cuoi mang
people.pop();
console.log(people);
// duyet cac phan tu trong mang
people.forEach(function(person, index) {
    console.log("Person " + (index + 1) + ": " + person.name + ", Age: " + person.age + ", Address: " + person.address);
})
// su dung map va filter
const totalAge = people.map((person, index) => {
    return person.age;
}) 
console.log(totalAge);

const adults = people.filter((person, index) => {
    return person.age > 18; 
})
console.log(adults);
// duyet cac key trong doi tuong
for (const key in pr1) {
    console.log(key, pr1[key]);
}