const ages = [32, 33, 16, 40];

const map1 = ages.map((age) => age * 2); 
console.log(map1); 

const filter1 = ages.filter((age, index) => {
    return age >= 18 ; 
})
console.log(filter1);
